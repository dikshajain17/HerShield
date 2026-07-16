const cron = require('node-cron');
const Trip = require('../models/trip');
const User = require('../models/user'); 
const sendSMS = require('../utils/sendSMS');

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

          // fetch the user who owns this trip
          const user = await User.findById(trip.user); 

          if (user && user.emergencyContacts && user.emergencyContacts.length > 0) {
            const message = ` Message from HerSheild: ${user.name} missed their check-in for a trip. Please check on them.`;

            for (const contact of user.emergencyContacts) {
              await sendSMS(contact.phone, message); 
            }
          }
        }
      }
    } catch (err) {
      console.error('Error in missed check-in cron job:', err);
    }
  });

  console.log('Missed check-in cron job started');
};

module.exports = startMissedCheckInJob;