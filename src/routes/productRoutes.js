'use strict';

const express               = require('express');
const { protect, restrictTo } = require('../middleware/auth');
const {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    searchProducts,
} = require('../controllers/productController');

const router = express.Router();

// ── Public ────────────────────────────────────────────────────────────────────
router.get ('/',          getAllProducts);
router.get ('/:id',       getProductById);
router.post('/search',    searchProducts);

// ── Admin only ────────────────────────────────────────────────────────────────
router.post  ('/',     protect, restrictTo('admin'), createProduct);
router.put   ('/:id',  protect, restrictTo('admin'), updateProduct);
router.delete('/:id',  protect, restrictTo('admin'), deleteProduct);

module.exports = router;
