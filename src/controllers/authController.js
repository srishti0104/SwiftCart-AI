'use strict';

const jwt  = require('jsonwebtoken');
const User = require('../models/User');

const TOKEN_EXPIRY = process.env.JWT_EXPIRES_IN || '7d';

// ─── Helper: sign a JWT for the given user _id ────────────────────────────────
function signToken(userId) {
    return jwt.sign(
        { id: userId },
        process.env.JWT_SECRET,
        { expiresIn: TOKEN_EXPIRY }
    );
}

// ─── Helper: send token in response body + httpOnly cookie ───────────────────
function sendTokenResponse(user, statusCode, res) {
    const token = signToken(user._id);

    const cookieOptions = {
        httpOnly: true,                          // not accessible via JS
        secure:   process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge:   7 * 24 * 60 * 60 * 1000,      // 7 days in ms
    };

    return res
        .status(statusCode)
        .cookie('jwt', token, cookieOptions)
        .json({
            success: true,
            token,
            user: {
                _id:   user._id,
                name:  user.name,
                email: user.email,
                role:  user.role,
            },
        });
}

// ─── POST /api/auth/register ──────────────────────────────────────────────────
async function register(req, res) {
    try {
        const { name, email, password, address } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'name, email, and password are required',
            });
        }

        // Check for existing account (avoids exposing details via mongo error)
        const existing = await User.findOne({ email: email.toLowerCase().trim() }).lean();
        if (existing) {
            return res.status(409).json({
                success: false,
                message: 'An account with that email already exists',
            });
        }

        const user = await User.create({ name, email, password, address });
        return sendTokenResponse(user, 201, res);

    } catch (err) {
        // Mongoose validation errors
        if (err.name === 'ValidationError') {
            const messages = Object.values(err.errors).map((e) => e.message);
            return res.status(400).json({ success: false, message: messages.join('. ') });
        }
        console.error('register error:', err.message);
        return res.status(500).json({ success: false, message: 'Registration failed' });
    }
}

// ─── POST /api/auth/login ─────────────────────────────────────────────────────
async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'email and password are required',
            });
        }

        // password field has select:false — explicitly include it
        const user = await User.findOne({ email: email.toLowerCase().trim() })
            .select('+password');

        if (!user || !user.isActive) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        const passwordMatch = await user.comparePassword(password);
        if (!passwordMatch) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        return sendTokenResponse(user, 200, res);

    } catch (err) {
        console.error('login error:', err.message);
        return res.status(500).json({ success: false, message: 'Login failed' });
    }
}

// ─── POST /api/auth/logout ────────────────────────────────────────────────────
function logout(req, res) {
    return res
        .cookie('jwt', '', { httpOnly: true, expires: new Date(0) })
        .json({ success: true, message: 'Logged out successfully' });
}

// ─── GET /api/auth/me ─────────────────────────────────────────────────────────
async function getMe(req, res) {
    try {
        // req.user is populated by the protect middleware
        const user = await User.findById(req.user._id).lean();
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }
        return res.json({ success: true, user });
    } catch (err) {
        console.error('getMe error:', err.message);
        return res.status(500).json({ success: false, message: 'Could not fetch profile' });
    }
}

// ─── PUT /api/auth/me ─────────────────────────────────────────────────────────
async function updateMe(req, res) {
    try {
        const allowed = ['name', 'address'];
        const updates = {};
        for (const key of allowed) {
            if (req.body[key] !== undefined) updates[key] = req.body[key];
        }

        // Prevent password change through this route
        if (req.body.password) {
            return res.status(400).json({
                success: false,
                message: 'Use /api/auth/change-password to update your password',
            });
        }

        const user = await User.findByIdAndUpdate(
            req.user._id,
            { $set: updates },
            { new: true, runValidators: true }
        ).lean();

        return res.json({ success: true, user });
    } catch (err) {
        console.error('updateMe error:', err.message);
        return res.status(500).json({ success: false, message: 'Profile update failed' });
    }
}

module.exports = { register, login, logout, getMe, updateMe };
