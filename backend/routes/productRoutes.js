
const express = require('express');
const { protect } = require('../middleware/authMiddleware.js');
const { admin } = require('../middleware/adminMiddleware.js');

const {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} = require('../controllers/productController.js');

const multer = require('multer');

const upload = multer({ dest: 'uploads/' });

const router = express.Router();

// Get all products and create new product
router.route('/')
    .get(getProducts)
    .post(protect, admin, upload.single('image'), createProduct);

// Get, update and delete specific product
router.route('/:id')
    .get(getProductById)
    .put(protect, admin, upload.single('image'), updateProduct)
    .delete(protect, admin, deleteProduct);

module.exports = router;
