const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

router.get('/analytics', adminController.getAnalytics);
router.post('/resolve-dispute', adminController.resolveDispute);

module.exports = router;