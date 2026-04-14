const mongoose = require('mongoose');

const VehicleSchema = new mongoose.Schema({
  _id: { type: Number },
  ownerid: {
    type: String,
    ref: 'User',
    required: true
  },
  name: { 
    type: String,
    required: true
  },
  regno: { 
    type: String,
    required: true,
    unique: true
  },
  type: {
    type: String,
    required: true,
    enum: ['bike', 'car', 'scooter', 'other']
  },
  buydt: { 
    type: String,
    required: true
  },
  servicesneeded: {
    type: String,
    default: ''
  },
  createdat: {
    type: String,
    default: () => new Date().toISOString().slice(0, 10)
  }
}, { versionKey: false });

module.exports = mongoose.model('Vehicle', VehicleSchema);
