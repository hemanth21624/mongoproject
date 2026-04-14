const express = require('express');
const { getDashboardStats, getVehicleCosts } = require('../controllers/dashboardController');

const router = express.Router();

router.route('/stats').get(getDashboardStats);
router.route('/vehicle-costs').get(getVehicleCosts);

module.exports = router;
