'use strict';

const mongoose = require('mongoose');

// ─── Sub-document: a single line item in the order ────────────────────────────
const orderItemSchema = new mongoose.Schema(
    {
        product: {
            type:     mongoose.Schema.Types.ObjectId,
            ref:      'Product',
            required: true,
        },
        // Snapshot fields — store the name/price at the time of purchase
        // so historical orders aren't affected by later catalogue changes.
        name: {
            type:     String,
            required: true,
        },
        price: {
            type:     Number,
            required: true,
            min:      0,
        },
        quantity: {
            type:     Number,
            required: true,
            min:      [1, 'Quantity must be at least 1'],
        },
        subtotal: {
            type:     Number,
            required: true,
            min:      0,
        },
    },
    { _id: false } // no separate _id for sub-documents
);

// ─── Main order schema ─────────────────────────────────────────────────────────
const orderSchema = new mongoose.Schema(
    {
        user: {
            type:     mongoose.Schema.Types.ObjectId,
            ref:      'User',
            required: true,
            index:    true,
        },
        items: {
            type:     [orderItemSchema],
            validate: {
                validator: (arr) => Array.isArray(arr) && arr.length > 0,
                message:   'An order must contain at least one item',
            },
        },
        totalAmount: {
            type:     Number,
            required: true,
            min:      0,
        },
        status: {
            type:    String,
            enum:    ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled', 'refunded'],
            default: 'confirmed',
            index:   true,
        },
        shippingAddress: {
            street:  { type: String, trim: true },
            city:    { type: String, trim: true },
            state:   { type: String, trim: true },
            pincode: { type: String, trim: true },
            country: { type: String, trim: true, default: 'India' },
        },
        paymentMethod: {
            type:    String,
            enum:    ['cod', 'upi', 'card', 'netbanking', 'wallet'],
            default: 'cod',
        },
        paymentStatus: {
            type:    String,
            enum:    ['pending', 'paid', 'failed', 'refunded'],
            default: 'pending',
        },
        // Idempotency key — the client generates a unique token per checkout
        // attempt; duplicate submissions with the same key are rejected.
        idempotencyKey: {
            type:   String,
            unique: true,
            sparse: true, // allow null/undefined for legacy rows
            index:  true,
        },
    },
    {
        timestamps: true,
    }
);

// ─── Pre-validate hook: auto-compute totalAmount from items ───────────────────
orderSchema.pre('validate', function (next) {
    if (this.items && this.items.length > 0) {
        this.totalAmount = this.items.reduce((sum, item) => sum + item.subtotal, 0);
    }
    next();
});

const Order = mongoose.model('Order', orderSchema);

module.exports = Order;
