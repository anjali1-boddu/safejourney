const express = require("express");
const router = express.Router();
const Journey = require("../models/Journey");
const authMiddleware = require("../middleware/authMiddleware");

// START JOURNEY
router.post("/start", authMiddleware, async (req, res) => {
  const { startLocation, destination, timeoutMinutes } = req.body;

  const journey = new Journey({
    userId: req.userId,
    startLocation,
    destination,
    timeoutMinutes,
    status: "active"
  });

  await journey.save();
  res.json(journey);
});

// GET ALL JOURNEYS
router.get("/", authMiddleware, async (req, res) => {
  const journeys = await Journey.find({ userId: req.userId });
  res.json(journeys);
});

// 🔴 CLEAR ALL JOURNEYS (THIS WAS MISSING / NOT LOADED)
router.delete("/clear", authMiddleware, async (req, res) => {
  await Journey.deleteMany({ userId: req.userId });
  res.json({ message: "All journeys cleared" });
});

module.exports = router;
