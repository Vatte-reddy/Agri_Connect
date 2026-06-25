const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

router.post('/create', orderController.createOrder);
router.get('/history', orderController.getHistory);
router.post('/confirm-delivery', orderController.confirmDelivery);

module.exports = router;