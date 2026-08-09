'use strict';

const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
    {
        // Keep the legacy numeric id so the AI search / frontend still works
        legacyId: {
            type:   Number,
            unique: true,
            index:  true,
        },
        name: {
            type:     String,
            required: [true, 'Product name is required'],
            trim:     true,
            maxlength: [200, 'Product name cannot exceed 200 characters'],
        },
        price: {
            type:     Number,
            required: [true, 'Price is required'],
            min:      [0, 'Price cannot be negative'],
        },
        stock: {
            type:    Number,
            required: [true, 'Stock is required'],
            min:     [0, 'Stock cannot be negative'],
            default: 0,
        },
        tags: {
            type:  String,
            trim:  true,
            default: '',
        },
        image: {
            type:  String,
            trim:  true,
            default: '',
        },
        isActive: {
            type:    Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

// ─── Text index for fallback keyword search ────────────────────────────────────
productSchema.index({ name: 'text', tags: 'text' });

// ─── Virtual: whether the product is currently in stock ───────────────────────
productSchema.virtual('inStock').get(function () {
    return this.stock > 0;
});

// ─── Static: atomically decrement stock inside an existing session ────────────
// Used by the checkout transaction — throws if stock would go below 0.
productSchema.statics.decrementStock = async function (productId, qty, session) {
    const product = await this.findOneAndUpdate(
        { _id: productId, stock: { $gte: qty } }, // guard: enough stock
        { $inc: { stock: -qty } },
        { new: true, session }
    );
    if (!product) {
        throw new Error(`Insufficient stock for product ${productId}`);
    }
    return product;
};

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
