// Import the tools we installed
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();
const authRoutes = require('./routes/auth');
const tripRoutes = require('./routes/trips');
const startMissedCheckInJob = require('./cron/missedCheckIn'); // for missed check ins

// Create our server app
const app = express();

// Middleware: lets our server understand JSON data sent from frontend
app.use(express.json());
app.use(cors());

app.use('/api/auth', authRoutes); // anything tht end with api auth goes to the route file to handle
app.use('/api/trips', tripRoutes);

app.get('/', (req, res) => {
  res.send('Safety App server is running!');
});

// Start the server on a port
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
    startMissedCheckInJob();
  })
  .catch((err) => console.error('MongoDB connection error:', err));