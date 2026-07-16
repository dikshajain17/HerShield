const twilio = require('twilio');

const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

async function sendSMS(to, message) {
  try {
    const result = await client.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: to,
    });
    console.log(`SMS sent to ${to}, SID: ${result.sid}`);
    return result;
  } catch (err) {
    console.error(`Failed to send SMS to ${to}:`, err.message);
    return { error: err.message, to };
  }
}

module.exports = sendSMS;