const express = require('express');
const {
  getServices,
  createService,
  updateService,
  deleteService,
  completeAllServices,
  deleteLowCostServices
} = require('../controllers/serviceController');

const router = express.Router();

router.route('/status/complete-all').put(completeAllServices);
router.route('/cleanup/low-cost').delete(deleteLowCostServices);

router
  .route('/')
  .get(getServices)
  .post(createService);

router
  .route('/:id')
  .put(updateService)
  .delete(deleteService);

module.exports = router;
