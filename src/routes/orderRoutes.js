'use strict';

const express               = require('express');
const { protect, restrictTo } = require('../middleware/auth');
const { checkout }            = require('../controllers/checkoutController');
const Order                   = require('../models/Order');

const router = express.Router();

// All order routes require authentication
router.use(protect);

// ─── POST /api/orders/checkout ── ACID transaction endpoint ──────────────────
router.post('/checkout', checkout);

// ─── GET /api/orders  — current user's order history ─────────────────────────
router.get('/', async (req, res) => {
    try {
        const page  = Math.max(1, parseInt(req.query.page)  || 1);
        const limit = Math.min(50, parseInt(req.query.limit) || 10);
        const skip  = (page - 1) * limit;

        const [orders, total] = await Promise.all([
            Order.find({ user: req.user._id })
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .populate('items.product', 'name image legacyId')
                .lean(),
            Order.countDocuments({ user: req.user._id }),
        ]);

        return res.json({
            success: true,
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
            orders,
        });
    } catch (err) {
        console.error('GET /orders error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to fetch orders' });
    }
});

// ─── GET /api/orders/:id ──────────────────────────────────────────────────────
router.get('/:id', async (req, res) => {
    try {
        const order = await Order.findOne({
            _id:  req.params.id,
            user: req.user._id,          // customers can only see their own orders
        })
            .populate('items.product', 'name image legacyId')
            .lean();

        if (!order) {
            return res.status(404).json({ success: false, message: 'Order not found' });
        }
        return res.json({ success: true, order });
    } catch (err) {
        console.error('GET /orders/:id error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to fetch order' });
    }
});

// ─── Admin: list all orders ───────────────────────────────────────────────────
router.get('/admin/all', restrictTo('admin'), async (req, res) => {
    try {
        const page   = Math.max(1, parseInt(req.query.page)   || 1);
        const limit  = Math.min(100, parseInt(req.query.limit) || 20);
        const skip   = (page - 1) * limit;
        const filter = req.query.status ? { status: req.query.status } : {};

        const [orders, total] = await Promise.all([
            Order.find(filter)
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .populate('user', 'name email')
                .populate('items.product', 'name legacyId')
                .lean(),
            Order.countDocuments(filter),
        ]);

        return res.json({ success: true, page, limit, total, orders });
    } catch (err) {
        console.error('GET /orders/admin/all error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to fetch orders' });
    }
});

// ─── Admin: update order status ───────────────────────────────────────────────
router.patch('/:id/status', restrictTo('admin'), async (req, res) => {
    try {
        const { status } = req.body;
        const validStatuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled', 'refunded'];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: `status must be one of: ${validStatuses.join(', ')}`,
            });
        }

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { $set: { status } },
            { new: true }
        ).lean();

        if (!order) {
            return res.status(404).json({ success: false, message: 'Order not found' });
        }
        return res.json({ success: true, order });
    } catch (err) {
        console.error('PATCH /orders/:id/status error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to update order status' });
    }
});

module.exports = router;
