const sendEmergencyAlert = require("./alertService");
const Journey = require("../models/Journey");
const checkEmergencies = async () => {
  const now = new Date();

  const journeys = await Journey.find({ status: "active" });

  for (let j of journeys) {
    const diffMinutes =
      (now - j.startedAt) / (1000 * 60);

    if (diffMinutes > j.timeoutMinutes) {
  j.status = "emergency";
  await j.save();

  sendEmergencyAlert(j); // 🔔 ALERT
}

  }
};

module.exports = checkEmergencies;
