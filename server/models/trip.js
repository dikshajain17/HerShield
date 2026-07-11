const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  destination: {
    type: String,
    required: true,
    trim: true
  },
  expectedDuration: {
    type: Number,
    required: true
  },
  startTime: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['active', 'checked-in', 'missed', 'cancelled'],
    default: 'active'
  },
 lastCheckIn: {
   type: Date,
    default: null 
  }},
{ timestamps: true });

module.exports = mongoose.model('trip', tripSchema);