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
 emergencyContacts: {
    type: [
      {
        name: String,
        phone: String
      }
    ],
    validate: {
      validator: function (arr) {
        return arr.length <= 3;
      },
      message: 'You can add up to 3 emergency contacts only'
    },
    default: []
  }
}, { timestamps: true });
 
const User = mongoose.models.User || mongoose.model('User', userSchema);

module.exports = User;