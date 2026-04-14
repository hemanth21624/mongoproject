const Service = require('../models/Service');
const Log = require('../models/Log');

// @desc    Get all services (supports filtering)
// @route   GET /api/services
exports.getServices = async (req, res) => {
  try {
    let query;

    // Copy req.query
    const reqQuery = { ...req.query };

    // Fields to exclude from normal matching
    const removeFields = ['select', 'sort', 'page', 'limit', 'costGt', 'costLt', 'serviceTypes', 'excludeCenter', 'upcoming'];
    removeFields.forEach(param => delete reqQuery[param]);

    // Create query string
    let queryStr = JSON.stringify(reqQuery);
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in|ne)\b/g, match => `$${match}`);
    let parsedQuery = JSON.parse(queryStr);

    // Advanced Filtering implementation from rules
    if (req.query.costGt) {
      parsedQuery.cost = { ...parsedQuery.cost, $gt: parseInt(req.query.costGt) };
    }
    if (req.query.costLt) {
      parsedQuery.cost = { ...parsedQuery.cost, $lt: parseInt(req.query.costLt) };
    }
    if (req.query.serviceTypes) {
      parsedQuery.stype = { $in: req.query.serviceTypes.split(',') };
    }
    if (req.query.excludeCenter) {
      parsedQuery.center = { $ne: req.query.excludeCenter };
    }
    if (req.query.upcoming === 'true') {
      const today = new Date();
      const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
      parsedQuery.nxtdt = { $lt: nextWeek.toISOString().slice(0, 10), $gt: today.toISOString().slice(0, 10) };
    }

    query = Service.find(parsedQuery).populate('vid', 'name regno type');

    // Sort
    if (req.query.sort) {
      const sortBy = req.query.sort.split(',').join(' ');
      query = query.sort(sortBy);
    } else {
      query = query.sort('-createdAt');
    }

    // Limit
    if (req.query.limit) {
      query = query.limit(parseInt(req.query.limit));
    }

    const services = await query;
    res.status(200).json({ success: true, count: services.length, data: services });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Create new service
// @route   POST /api/services
exports.createService = async (req, res) => {
  try {
    // Denormalization Logic: Pull Vehicle name/regNo directly into the service Document
    if (req.body.vid) {
      const Vehicle = require('../models/Vehicle');
      const vehicleObj = await Vehicle.findOne({ _id: Number(req.body.vid) });
      if (vehicleObj) {
        req.body.vehiclename = vehicleObj.name;
        req.body.vehicleregno = vehicleObj.regno;
      }
    }

    // Auto-Increment Logic
    const lastService = await Service.findOne().sort({ _id: -1 });
    req.body._id = lastService && lastService._id >= 2011 ? lastService._id + 1 : 2011;

    const service = await Service.create(req.body);
    await Log.create({ action: 'Created service record', endpoint: 'POST /api/services' });
    res.status(201).json({ success: true, data: service });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Update single service
// @route   PUT /api/services/:id
exports.updateService = async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!service) {
      return res.status(404).json({ success: false, error: 'Service not found' });
    }
    await Log.create({ action: 'Updated service record', endpoint: `PUT /api/services/${req.params.id}` });
    res.status(200).json({ success: true, data: service });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Mark all past services as completed
// @route   PUT /api/services/status/complete-all
exports.completeAllServices = async (req, res) => {
  try {
    const result = await Service.updateMany(
      { status: 'pending' },
      { $set: { status: 'completed' } }
    );
    await Log.create({ action: 'Bulk updated service status', endpoint: 'PUT /api/services/status/complete-all' });
    res.status(200).json({ success: true, updatedCount: result.modifiedCount });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Delete service
// @route   DELETE /api/services/:id
exports.deleteService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ success: false, error: 'Service not found' });
    }
    await service.deleteOne();
    await Log.create({ action: 'Deleted service record', endpoint: `DELETE /api/services/${req.params.id}` });
    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Delete low cost services (demo specific)
// @route   DELETE /api/services/cleanup/low-cost
exports.deleteLowCostServices = async (req, res) => {
  try {
    const result = await Service.deleteMany({ cost: { $lt: 500 } });
    await Log.create({ action: 'Bulk deleted low cost services', endpoint: 'DELETE /api/services/cleanup/low-cost' });
    res.status(200).json({ success: true, deletedCount: result.deletedCount });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};
