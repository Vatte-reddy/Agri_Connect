const express = require('express');
const router = express.Router();
const logisticsController = require('../controllers/logisticsController');

router.get('/drones', logisticsController.getDrones);
router.post('/deploy-drone', logisticsController.deployDrone);
router.post('/update-flight', logisticsController.updateFlight);

module.exports = router;