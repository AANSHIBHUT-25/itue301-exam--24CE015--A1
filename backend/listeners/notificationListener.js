const parcelEvents = require('../events/parcelEvents');

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

parcelEvents.on('parcel-booked', async ({ trackingId, destinationCity, email }) => {
  try {
    console.log(
      `[NOTIFY] start | timestamp=${new Date().toISOString()} | trackingId=${trackingId} | destination=${destinationCity} | recipient=${email || 'N/A'}`
    );

    await delay(2000);

    console.log(
      `[NOTIFY] done  | timestamp=${new Date().toISOString()} | trackingId=${trackingId} | SMS confirmation sent to ${email || 'customer'}`
    );
  } catch (err) {
    console.error(
      `[NOTIFY] error | timestamp=${new Date().toISOString()} | trackingId=${trackingId} | ${err.message}`
    );
  }
});

module.exports = parcelEvents;
