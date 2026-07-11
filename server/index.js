// Import the tools we installed
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();
const authRoutes = require('./routes/auth');
const tripRoutes = require('./routes/trips'); 

// Create our server app
const app = express();

// Middleware: lets our server understand JSON data sent from frontend
app.use(express.json());
app.use(cors());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch((err) => console.log('MongoDB connection error:', err));
app.use('/api/auth', authRoutes);// anything tht end with api auth goes to the route file to handle
// A simple test route - just to check server is alive
app.use('/api/trips', tripRoutes);
app.get('/', (req, res) => {
  res.send('Safety App server is running!');
});

// Start the server on a port
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
const startMissedCheckInJob = require('./cron/missedCheckIn'); // for missed check ins

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    startMissedCheckInJob();
  })
  .catch((err) => console.error('MongoDB connection error:', err));