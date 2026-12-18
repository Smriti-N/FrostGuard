const Alert = require("./models/Alert");

async function sendAlert({ elderId, type, severity, message }) {
  const alert = await Alert.create({ elderId, type, severity, message });
  console.log(`[ALERT:${type}/${severity}] ${message}`);
  // TODO: email the family through SES (added after AWS setup)
  return alert;
}

module.exports = { sendAlert };