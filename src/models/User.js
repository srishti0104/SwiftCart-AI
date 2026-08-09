'use strict';

const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');

const SALT_ROUNDS = 12;

const userSchema = new mongoose.Schema(
    {
        name: {
            type:     String,
            required: [true, 'Name is required'],
            trim:     true,
            minlength: [2, 'Name must be at least 2 characters'],
            maxlength: [100, 'Name cannot exceed 100 characters'],
        },
        email: {
            type:      String,
            required:  [true, 'Email is required'],
            unique:    true,
            lowercase: true,
            trim:      true,
            match: [
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                'Please provide a valid email address',
            ],
        },
        password: {
            type:     String,
            required: [true, 'Password is required'],
            minlength: [8, 'Password must be at least 8 characters'],
            // Never send the password back in responses
            select:   false,
        },
        role: {
            type:    String,
            enum:    ['customer', 'admin'],
            default: 'customer',
        },
        address: {
            street:  { type: String, trim: true },
            city:    { type: String, trim: true },
            state:   { type: String, trim: true },
            pincode: { type: String, trim: true },
            country: { type: String, trim: true, default: 'India' },
        },
        isActive: {
            type:    Boolean,
            default: true,
        },
    },
    {
        timestamps: true, // adds createdAt + updatedAt
    }
);

// ─── Pre-save hook: hash password only when it has been modified ───────────────
userSchema.pre('save', async function hashPassword(next) {
    if (!this.isModified('password')) return next();
    try {
        this.password = await bcrypt.hash(this.password, SALT_ROUNDS);
        next();
    } catch (err) {
        next(err);
    }
});

// ─── Instance method: compare a plain-text password against the stored hash ───
userSchema.methods.comparePassword = async function comparePassword(candidate) {
    return bcrypt.compare(candidate, this.password);
};

// ─── Sanitise output: strip password even if select:false is bypassed ─────────
userSchema.methods.toJSON = function () {
    const obj = this.toObject();
    delete obj.password;
    return obj;
};

const User = mongoose.model('User', userSchema);

module.exports = User;
