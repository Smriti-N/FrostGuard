const express = require("express");
const Alert = require("./models/Alert");

const router = express.Router();

// Alert feed for an elder, newest first
router.get("/", async (req, res) => {
  const { elderId } = req.query;
  if (!elderId) return res.status(400).json({ error: "elderId is required" });
  const alerts = await Alert.find({ elderId }).sort({ createdAt: -1 });
  res.json(alerts);
});

// Mark an alert as seen
router.patch("/:id/seen", async (req, res) => {
  try {
    const alert = await Alert.findByIdAndUpdate(
      req.params.id,
      { seen: true },
      { new: true }
    );
    if (!alert) return res.status(404).json({ error: "Alert not found" });
    res.json(alert);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;