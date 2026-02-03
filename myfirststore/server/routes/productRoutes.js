const express = require('express');
const router = express.Router();
const { getProducts, getProductById, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');

// Public Routes
router.get('/', getProducts);
router.get('/:id', getProductById);

// Admin Routes (In a real app, add verifyToken middleware here)
router.post('/', createProduct);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

module.exports = router;