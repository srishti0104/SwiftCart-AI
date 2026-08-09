'use strict';

const mongoose = require('mongoose');
const Product  = require('../models/Product');

// ─── GET /api/products ────────────────────────────────────────────────────────
// Returns all active products. Supports ?page, ?limit, ?tags query params.
async function getAllProducts(req, res) {
    try {
        const page  = Math.max(1, parseInt(req.query.page)  || 1);
        const limit = Math.min(100, parseInt(req.query.limit) || 50);
        const skip  = (page - 1) * limit;

        const filter = { isActive: true };
        if (req.query.tags) {
            // Partial, case-insensitive tag match
            filter.tags = { $regex: req.query.tags, $options: 'i' };
        }
        if (req.query.inStock === 'true') {
            filter.stock = { $gt: 0 };
        }

        const [products, total] = await Promise.all([
            Product.find(filter).skip(skip).limit(limit).lean(),
            Product.countDocuments(filter),
        ]);

        return res.json({
            success: true,
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
            products,
        });
    } catch (err) {
        console.error('getAllProducts error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to fetch products' });
    }
}

// ─── GET /api/products/:id ────────────────────────────────────────────────────
async function getProductById(req, res) {
    try {
        const { id } = req.params;

        // Accept either a MongoDB ObjectId or the legacy numeric legacyId
        const filter = mongoose.isValidObjectId(id)
            ? { _id: id, isActive: true }
            : { legacyId: Number(id), isActive: true };

        const product = await Product.findOne(filter).lean();
        if (!product) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }
        return res.json({ success: true, product });
    } catch (err) {
        console.error('getProductById error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to fetch product' });
    }
}

// ─── POST /api/products  (admin only) ────────────────────────────────────────
async function createProduct(req, res) {
    try {
        const { name, price, stock, tags, image, legacyId } = req.body;

        if (!name || price == null) {
            return res.status(400).json({ success: false, message: 'name and price are required' });
        }

        const product = await Product.create({ name, price, stock, tags, image, legacyId });
        return res.status(201).json({ success: true, product });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({ success: false, message: 'A product with that legacyId already exists' });
        }
        console.error('createProduct error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to create product' });
    }
}

// ─── PUT /api/products/:id  (admin only) ─────────────────────────────────────
async function updateProduct(req, res) {
    try {
        const allowed = ['name', 'price', 'stock', 'tags', 'image', 'isActive'];
        const updates = {};
        for (const key of allowed) {
            if (req.body[key] !== undefined) updates[key] = req.body[key];
        }

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            { $set: updates },
            { new: true, runValidators: true }
        );
        if (!product) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }
        return res.json({ success: true, product });
    } catch (err) {
        console.error('updateProduct error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to update product' });
    }
}

// ─── DELETE /api/products/:id  (admin only — soft delete) ────────────────────
async function deleteProduct(req, res) {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            { $set: { isActive: false } },
            { new: true }
        );
        if (!product) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }
        return res.json({ success: true, message: 'Product deactivated' });
    } catch (err) {
        console.error('deleteProduct error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to delete product' });
    }
}

// ─── POST /api/search-smart  (kept for AI search compatibility) ───────────────
// This is handled directly in server.js (requires Gemini client); this
// controller only provides the fallback text search used by other callers.
async function searchProducts(req, res) {
    try {
        const { query } = req.body;
        if (!query || typeof query !== 'string') {
            return res.status(400).json({ success: false, message: 'query is required' });
        }

        const products = await Product.find(
            {
                $text: { $search: query },
                isActive: true,
            },
            { score: { $meta: 'textScore' } }
        )
            .sort({ score: { $meta: 'textScore' } })
            .limit(20)
            .lean();

        return res.json({ success: true, products });
    } catch (err) {
        // Text index might not exist yet — fall back to regex
        const { query } = req.body;
        const products = await Product.find({
            isActive: true,
            $or: [
                { name: { $regex: query, $options: 'i' } },
                { tags: { $regex: query, $options: 'i' } },
            ],
        })
            .limit(20)
            .lean();

        return res.json({ success: true, products });
    }
}

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    searchProducts,
};
