require('dotenv').config();
const twilio = require('twilio');

const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

client.messages
  .create({
    body: 'Test message from HerShield 🚨',
    from: process.env.TWILIO_PHONE_NUMBER,
    to: '+919425714700', // your verified number
  })
  .then((message) => console.log('✅ SMS sent! SID:', message.sid))
  .catch((err) => console.error('❌ Failed:', err.message));