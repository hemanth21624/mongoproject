const Vehicle = require('../models/Vehicle');
const Log = require('../models/Log');
const User = require('../models/User');

// @desc    Get all vehicles
// @route   GET /api/vehicles
exports.getVehicles = async (req, res) => {
  try {
    const vehicles = await Vehicle.find().populate('ownerid', 'name email');
    res.status(200).json({ success: true, count: vehicles.length, data: vehicles });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Create new vehicle
// @route   POST /api/vehicles
exports.createVehicle = async (req, res) => {
  try {
    // Map Frontend Username to Backend User ID
    if (req.body.ownername) {
      const User = require('../models/User');
      const userObj = await User.findOne({ name: req.body.ownername });
      if (userObj) {
        req.body.ownerid = userObj._id;
      } else {
        req.body.ownerid = req.body.ownername; // Fallback for purely local mock users mapping
      }
    }

    if (!req.body.ownerid) {
      const defaultUser = await User.findOne();
      if (defaultUser) {
        req.body.ownerid = defaultUser._id;
      } else {
        return res.status(400).json({ success: false, error: 'No users found in database to assign as owner.' });
      }
    }

    // Auto-Increment Logic
    const lastVehicle = await Vehicle.findOne().sort({ _id: -1 });
    req.body._id = lastVehicle && lastVehicle._id >= 1101 ? lastVehicle._id + 1 : 1101;

    const vehicle = await Vehicle.create(req.body);
    await Log.create({ action: `Created vehicle ${vehicle.name}`, endpoint: 'POST /api/vehicles' });
    res.status(201).json({ success: true, data: vehicle });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ success: false, error: 'Registration number already exists.' });
    }
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Get single vehicle
// @route   GET /api/vehicles/:id
exports.getVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle) {
      return res.status(404).json({ success: false, error: 'Vehicle not found' });
    }
    res.status(200).json({ success: true, data: vehicle });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Update vehicle
// @route   PUT /api/vehicles/:id
exports.updateVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!vehicle) {
      return res.status(404).json({ success: false, error: 'Vehicle not found' });
    }
    await Log.create({ action: `Updated vehicle ${vehicle.name}`, endpoint: 'PUT /api/vehicles/:id' });
    res.status(200).json({ success: true, data: vehicle });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ success: false, error: 'Registration number already exists.' });
    }
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Delete vehicle
// @route   DELETE /api/vehicles/:id
exports.deleteVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle) {
      return res.status(404).json({ success: false, error: 'Vehicle not found' });
    }
    await vehicle.deleteOne();
    await Log.create({ action: `Deleted vehicle ${vehicle.name}`, endpoint: 'DELETE /api/vehicles/:id' });
    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};
