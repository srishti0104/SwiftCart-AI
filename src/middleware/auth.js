'use strict';

const jwt  = require('jsonwebtoken');
const User = require('../models/User');

/**
 * protect — verifies JWT from Authorization header or httpOnly cookie.
 * Attaches the decoded user document to req.user on success.
 */
async function protect(req, res, next) {
    try {
        let token;

        // 1. Bearer token in Authorization header
        const authHeader = req.headers.authorization;
        if (authHeader && authHeader.startsWith('Bearer ')) {
            token = authHeader.split(' ')[1];
        }

        // 2. Fall back to httpOnly cookie (set by login/register)
        if (!token && req.cookies && req.cookies.jwt) {
            token = req.cookies.jwt;
        }

        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Not authenticated — please log in',
            });
        }

        // Verify signature and expiry
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Confirm the user still exists and is active
        const user = await User.findById(decoded.id).lean();
        if (!user || !user.isActive) {
            return res.status(401).json({
                success: false,
                message: 'User no longer exists or has been deactivated',
            });
        }

        req.user = user;
        next();

    } catch (err) {
        const isExpired  = err.name === 'TokenExpiredError';
        const isInvalid  = err.name === 'JsonWebTokenError';

        if (isExpired) {
            return res.status(401).json({ success: false, message: 'Session expired — please log in again' });
        }
        if (isInvalid) {
            return res.status(401).json({ success: false, message: 'Invalid token' });
        }

        console.error('protect middleware error:', err.message);
        return res.status(500).json({ success: false, message: 'Authentication error' });
    }
}

/**
 * restrictTo — role-based access guard, used after protect.
 * Usage: router.delete('/...', protect, restrictTo('admin'), handler)
 */
function restrictTo(...roles) {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: `Access denied — requires role: ${roles.join(' or ')}`,
            });
        }
        next();
    };
}

module.exports = { protect, restrictTo };
