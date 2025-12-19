require('dotenv').config(); 
const express = require('express');
const http = require('http');
const { Server } = require("socket.io");
const cors = require('cors');
const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require('fs');
const path = require('path');
const products = require('./products');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('.')); 

const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: "*", methods: ["GET", "POST"] }
});

const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY) {
    console.error("❌ ERROR: GEMINI_API_KEY is missing from your .env file!");
    process.exit(1); 
}

const genAI = new GoogleGenerativeAI(API_KEY);

// --- HELPER: SAVE TO DISK ---
function saveProductsToDisk() {
    const fileContent = `const products = ${JSON.stringify(products, null, 2)};\n\nmodule.exports = products;`;
    const filePath = path.join(__dirname, 'products.js');
    
    fs.writeFile(filePath, fileContent, (err) => {
        if (err) console.error("❌ Error saving products:", err);
    });
}

// --- ROUTES ---
app.get('/api/products', (req, res) => {
    res.json(products);
});

app.post('/api/search-smart', async (req, res) => {
    const { query } = req.body;
    console.log(`\n🔍 Searching for: "${query}"`);

    if (!query) return res.status(400).json({ error: "No query provided" });

    const prompt = `
    You are a shopping assistant.
    Catalog: ${JSON.stringify(products)}.
    User Request: "${query}".
    
    Task: Return a JSON array of the IDs of the top 3 matching products.
    Strict Rules:
    - Return ONLY the JSON array (e.g., [2, 5]).
    - No explanations.
    - If no match, return [].
    `;

    try {
        console.log("🤖 Asking gemini-2.5-flash...");
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        handleAIResponse(text, res);
    } catch (error) {
        console.error("⚠️ Primary Model Failed, trying backup...");
        try {
            const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });
            const result = await model.generateContent(prompt);
            const response = await result.response;
            const text = response.text();
            handleAIResponse(text, res);
        } catch (secondError) {
            console.error("❌ All AI models failed.");
            const fallback = products.filter(p => 
                p.name.toLowerCase().includes(query.toLowerCase()) || 
                p.tags.includes(query.toLowerCase())
            );
            res.json(fallback);
        }
    }
});

function handleAIResponse(text, res) {
    try {
        const cleanedText = text.replace(/```json|```/g, '').trim();
        const ids = JSON.parse(cleanedText);
        const matchedProducts = products.filter(p => ids.includes(p.id));
        res.json(matchedProducts);
    } catch (e) {
        res.json([]);
    }
}

// --- SOCKETS ---
io.on('connection', (socket) => {
    console.log('User connected');

    socket.on('purchase', (productId) => {
        const product = products.find(p => p.id === productId);
        if (product && product.stock > 0) {
            product.stock--;
            io.emit('update-stock', { id: productId, newStock: product.stock });
            saveProductsToDisk();
        }
    });

    socket.on('return-item', (productId) => {
        const product = products.find(p => p.id === productId);
        if (product) {
            product.stock++; 
            io.emit('update-stock', { id: productId, newStock: product.stock });
            saveProductsToDisk();
        }
    });

    socket.on('checkout', (cart) => {
        console.log("🛒 Checkout Complete:", cart);
        saveProductsToDisk();
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);

});
