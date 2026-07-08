const mongoose = require('mongoose');

// User template
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  emergencyContacts: [
    {
      name: String,
      phone: String
    }
  ]
}, { timestamps: true });

// exported this model 
const User = mongoose.model('User', userSchema);

module.exports = User;