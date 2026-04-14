const mongoose = require('mongoose');

const ServiceSchema = new mongoose.Schema({
  _id: { type: Number },
  vid: { 
    type: Number,
    ref: 'Vehicle',
    required: true
  },
  vehiclename: {
    type: String
  },
  vehicleregno: {
    type: String
  },
  sdt: { 
    type: String,
    required: true
  },
  stype: { 
    type: String,
    required: true
  },
  center: { 
    type: String,
    required: true
  },
  cost: {
    type: Number,
    required: true
  },
  nxtdt: { 
    type: String
  },
  notes: {
    type: String
  },
  status: {
    type: String,
    default: 'pending',
    enum: ['pending', 'completed', 'cancelled']
  },
  paymentmode: {
    type: String,
    enum: ['cash', 'upi', 'card'],
    default: 'cash'
  },
  paymentid: {
    type: String,
    default: ''
  },
  createdat: {
    type: String,
    default: () => new Date().toISOString().slice(0, 10)
  }
}, { versionKey: false });

module.exports = mongoose.model('Service', ServiceSchema);
