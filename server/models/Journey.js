const mongoose = require("mongoose");

const JourneySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  startLocation: String,
  destination: String,
  status: {
    type: String,
    enum: ["active", "completed", "emergency"],
    default: "active"
  },
  startedAt: {
    type: Date,
    default: Date.now
  },
  checkInAt: Date,
  timeoutMinutes: {
    type: Number,
    default: 30
  }
});

module.exports = mongoose.model("Journey", JourneySchema);
