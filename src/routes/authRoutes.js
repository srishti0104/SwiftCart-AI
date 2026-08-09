'use strict';

const express    = require('express');
const { protect } = require('../middleware/auth');
const {
    register,
    login,
    logout,
    getMe,
    updateMe,
} = require('../controllers/authController');

const router = express.Router();

// Public routes
router.post('/register', register);
router.post('/login',    login);
router.post('/logout',   logout);

// Protected routes — valid JWT required
router.get ('/me', protect, getMe);
router.put ('/me', protect, updateMe);

module.exports = router;
