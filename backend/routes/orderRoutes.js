
const express = require('express');
const { protect } = require('../middleware/authMiddleware.js');
const { admin } = require('../middleware/adminMiddleware.js');

const orderController = require('../controllers/orderController.js');

const router = express.Router();

// Create Order
router.route('/')
    .post(protect, orderController.createOrder)
    .get(protect, admin, orderController.getOrders);

// Get My Orders
router.route('/myorders')
    .get(protect, orderController.myorders);

// Update Order Status
router.route('/:id/status')
    .put(protect, admin, orderController.UpdateOrderStatus);

module.exports = router;
