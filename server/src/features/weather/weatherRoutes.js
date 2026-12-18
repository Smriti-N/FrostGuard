const express = require("express");
const WeatherCheck = require("../../shared/models/WeatherCheck");
const { checkElderWeather } = require("./weatherService");

const router = express.Router();

// Run the temperature check right now
router.post("/check", async (req, res) => {
  try {
    const { elderId } = req.body;
    if (!elderId) return res.status(400).json({ error: "elderId is required" });
    const { check, isCold } = await checkElderWeather(elderId);
    res.json({ tempC: check.tempC, thresholdC: check.thresholdC, isCold });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Latest check for an elder
router.get("/latest", async (req, res) => {
  const { elderId } = req.query;
  if (!elderId) return res.status(400).json({ error: "elderId is required" });
  const latest = await WeatherCheck.findOne({ elderId }).sort({ createdAt: -1 });
  res.json(latest);
});

module.exports = router;