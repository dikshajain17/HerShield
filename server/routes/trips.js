const express = require('express');
const router = express.Router();
const Trip = require('../models/trip');
const authMiddleware = require('../middleware/auth');

router.post('/create', authMiddleware, async (req, res) => {
  try {
    const { destination, expectedDuration } = req.body;

    if (!destination || !expectedDuration) {
      return res.status(400).json({ message: 'Destination and expected duration are required' });
    }

    const trip = new Trip({
      user: req.userId,
      destination,
      expectedDuration
    });

    await trip.save();

    res.status(201).json({ message: 'Trip created', trip });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.patch('/:id/checkin', authMiddleware, async (req, res) => {
  try {
    const trip = await Trip.findOne({ _id: req.params.id, user: req.userId });
    if (!trip) return res.status(404).json({ message: 'Trip not found' });

    trip.status = 'checked-in';
    trip.lastCheckIn = new Date();
    await trip.save();

    res.status(200).json({ message: 'Checked in successfully', trip });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});
module.exports = router;