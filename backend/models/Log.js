const mongoose = require('mongoose');

const LogSchema = new mongoose.Schema({
  action: {
    type: String,
    required: true
  },
  endpoint: {
    type: String
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

// Important: the collection shouldn't be defined here if we enforce capped via DB init,
// but Mongoose allows passing `capped` option in Schema.
LogSchema.set('capped', { size: 1048576, max: 1000 });

module.exports = mongoose.model('Log', LogSchema);
