const express = require('express');
const router = express.Router();
const {
  createProduct,
  getAllProducts,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');

const { verifyToken } = require('../middleware/authMiddleware');
const isAdmin = require('../middleware/isAdmin');

// @route   POST /api/products
// @desc    Create a product (admin only)
router.post('/', verifyToken, isAdmin, createProduct);

// @route   GET /api/products
// @desc    Get all products (public)
router.get('/', getAllProducts);

// @route   PUT /api/products/:id
// @desc    Update a product (admin only)
router.put('/:id', verifyToken, isAdmin, updateProduct);

// @route   DELETE /api/products/:id
// @desc    Delete a product (admin only)
router.delete('/:id', verifyToken, isAdmin, deleteProduct);

module.exports = router;

