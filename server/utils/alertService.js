const sendEmergencyAlert = (journey) => {
  console.log("🚨 EMERGENCY ALERT 🚨");
  console.log("User:", journey.userId.toString());
  console.log("From:", journey.startLocation);
  console.log("To:", journey.destination);
  console.log("Journey ID:", journey._id.toString());
};

module.exports = sendEmergencyAlert;
