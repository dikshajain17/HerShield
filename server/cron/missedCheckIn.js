const cron = require('node-cron');
const Trip = require('../models/trip');

const startMissedCheckInJob = () => {
  cron.schedule('* * * * *', async () => {
    try {
      const now = new Date();
      const activeTrips = await Trip.find({ status: 'active' });

      for (const trip of activeTrips) {
        const deadline = new Date(
          trip.startTime.getTime() + trip.expectedDuration * 60000
        );

        if (now > deadline) {
          trip.status = 'missed';
          await trip.save();
          console.log(`Trip ${trip._id} marked as missed`);
        }
      }
    } catch (err) {
      console.error('Error in missed check-in cron job:', err);
    }
  });

  console.log('Missed check-in cron job started');
};

module.exports = startMissedCheckInJob;