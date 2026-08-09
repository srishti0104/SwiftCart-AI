'use strict';

require('dotenv').config();

const express    = require('express');
const http       = require('http');
const { Server } = require('socket.io');
const cors       = require('cors');
const cookieParser = require('cookie-parser');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const connectDB      = require('./src/config/db');
const Product        = require('./src/models/Product');
const authRoutes     = require('./src/routes/authRoutes');
const productRoutes  = require('./src/routes/productRoutes');
const orderRoutes    = require('./src/routes/orderRoutes');

// ─── Validate required env vars before anything else ─────────────────────────
const REQUIRED_ENV = ['MONGO_URI', 'JWT_SECRET', 'GEMINI_API_KEY'];
const missing = REQUIRED_ENV.filter((k) => !process.env[k]);
if (missing.length) {
    console.error(`❌  Missing required environment variables: ${missing.join(', ')}`);
    process.exit(1);
}

// ─── Express + HTTP server + Socket.IO ───────────────────────────────────────
const app    = express();
const server = http.createServer(app);
const io     = new Server(server, {
    cors: { origin: '*', methods: ['GET', 'POST'] },
});

// ─── Core middleware ──────────────────────────────────────────────────────────
app.use(cors({ origin: process.env.CLIENT_ORIGIN || '*', credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use(express.static('.'));

// ─── Gemini AI client ─────────────────────────────────────────────────────────
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// ─── API Routes ───────────────────────────────────────────────────────────────
app.use('/api/auth',     authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders',   orderRoutes);

// ─── Legacy GET /api/products compatibility route ─────────────────────────────
// The original frontend calls GET /api/products and expects a flat array.
// The new route handler returns { success, products, … } — this shim
// keeps the legacy shape working while we transition the frontend.
app.get('/api/products-legacy', async (req, res) => {
    try {
        const products = await Product.find({ isActive: true })
            .select('legacyId name price stock tags image')
            .lean();

        // Map back to the shape the original script.js expects
        const shaped = products.map((p) => ({
            id:    p.legacyId,
            name:  p.name,
            price: p.price,
            stock: p.stock,
            tags:  p.tags,
            image: p.image,
        }));
        res.json(shaped);
    } catch (err) {
        console.error('products-legacy error:', err.message);
        res.status(500).json({ error: 'Failed to fetch products' });
    }
});

// ─── AI Smart Search ──────────────────────────────────────────────────────────
app.post('/api/search-smart', async (req, res) => {
    const { query } = req.body;
    if (!query) return res.status(400).json({ error: 'No query provided' });

    console.log(`\n🔍  AI search: "${query}"`);

    // Fetch all products to give Gemini the full catalogue context
    let catalogue;
    try {
        catalogue = await Product.find({ isActive: true })
            .select('legacyId name tags')
            .lean();
    } catch (err) {
        console.error('Catalogue fetch for AI failed:', err.message);
        return res.status(500).json({ error: 'Failed to load product catalogue' });
    }

    const catalogueSummary = catalogue.map((p) => ({
        id:   p.legacyId,
        name: p.name,
        tags: p.tags,
    }));

    const prompt = `
You are a shopping assistant.
Catalog: ${JSON.stringify(catalogueSummary)}.
User Request: "${query}".

Task: Return a JSON array of the legacyId numbers of the top 3 matching products.
Strict Rules:
- Return ONLY the JSON array (e.g., [2, 5]).
- No explanations.
- If no match, return [].
`;

    const tryModel = async (modelName) => {
        const model  = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent(prompt);
        return result.response.text();
    };

    let ids = [];
    try {
        const text    = await tryModel('gemini-2.5-flash');
        const cleaned = text.replace(/```json|```/g, '').trim();
        ids = JSON.parse(cleaned);
    } catch {
        try {
            const text    = await tryModel('gemini-flash-latest');
            const cleaned = text.replace(/```json|```/g, '').trim();
            ids = JSON.parse(cleaned);
        } catch (err) {
            console.error('Both AI models failed, falling back to text search:', err.message);
        }
    }

    try {
        let matchedProducts;
        if (ids.length > 0) {
            matchedProducts = await Product.find({
                legacyId: { $in: ids },
                isActive: true,
            }).lean();
        } else {
            // Keyword fallback
            matchedProducts = await Product.find({
                isActive: true,
                $or: [
                    { name: { $regex: query, $options: 'i' } },
                    { tags: { $regex: query, $options: 'i' } },
                ],
            }).limit(10).lean();
        }

        // Shape results to match legacy frontend expectation
        const shaped = matchedProducts.map((p) => ({
            id:    p.legacyId,
            name:  p.name,
            price: p.price,
            stock: p.stock,
            tags:  p.tags,
            image: p.image,
        }));

        res.json(shaped);
    } catch (err) {
        console.error('search-smart DB error:', err.message);
        res.status(500).json({ error: 'Search failed' });
    }
});

// ─── Socket.IO — real-time stock updates ─────────────────────────────────────
io.on('connection', (socket) => {
    console.log('🔌  Socket connected:', socket.id);

    // purchase — decrement stock by 1 (for the real-time UI feedback)
    // The durable decrement happens inside the checkout transaction.
    socket.on('purchase', async (legacyId) => {
        try {
            const product = await Product.findOneAndUpdate(
                { legacyId, stock: { $gt: 0 } },
                { $inc: { stock: -1 } },
                { new: true }
            );
            if (product) {
                io.emit('update-stock', { id: legacyId, newStock: product.stock });
            }
        } catch (err) {
            console.error('Socket purchase error:', err.message);
        }
    });

    // return-item — increment stock by 1
    socket.on('return-item', async (legacyId) => {
        try {
            const product = await Product.findOneAndUpdate(
                { legacyId },
                { $inc: { stock: 1 } },
                { new: true }
            );
            if (product) {
                io.emit('update-stock', { id: legacyId, newStock: product.stock });
            }
        } catch (err) {
            console.error('Socket return-item error:', err.message);
        }
    });

    // checkout — broadcast confirmation (actual DB write is done via REST)
    socket.on('checkout', (cart) => {
        console.log('🛒  Checkout event received via socket:', cart);
        // No DB write here — checkout is handled by the ACID REST endpoint
    });

    socket.on('disconnect', () => {
        console.log('🔌  Socket disconnected:', socket.id);
    });
});

// ─── 404 handler ─────────────────────────────────────────────────────────────
app.use((req, res) => {
    res.status(404).json({ success: false, message: `Route ${req.method} ${req.path} not found` });
});

// ─── Global error handler ────────────────────────────────────────────────────
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err.message);
    res.status(err.status || 500).json({
        success: false,
        message: process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message,
    });
});

// ─── Boot: connect to MongoDB then start listening ────────────────────────────
const PORT = process.env.PORT || 3000;

connectDB().then(() => {
    server.listen(PORT, () => {
        console.log(`🚀  SwiftCart-AI running  →  http://localhost:${PORT}`);
        console.log(`📦  Environment          →  ${process.env.NODE_ENV || 'development'}`);
    });
});
