const express = require("express");
const DoseLog = require("../models/DoseLog");

const router = express.Router();

// Pending reminders for the elder page
router.get("/reminders/due", async (req, res) => {
  try {
    const { elderId } = req.query;
    if (!elderId) {
      return res.status(400).json({ error: "elderId is required" });
    }
    const doses = await DoseLog.find({
      elderId,
      status: "pending",
      scheduledFor: { $lte: new Date() },
    }).populate("medicineId", "name notes");
    res.json(doses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Elder tapped "Li" (taken)
router.post("/doses/:id/taken", async (req, res) => {
  try {
    const dose = await DoseLog.findByIdAndUpdate(
      req.params.id,
      { status: "taken" },
      { new: true },
    );
    if (!dose) return res.status(404).json({ error: "Dose not found" });
    res.json(dose);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Dose log for the dashboard
router.get("/doses", async (req, res) => {
  try {
    const { elderId } = req.query;
    if (!elderId) {
      return res.status(400).json({ error: "elderId is required" });
    }
    const doses = await DoseLog.find({ elderId })
      .sort({ scheduledFor: -1 })
      .populate("medicineId", "name");
    res.json(doses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// Elder tapped "Baad mein" (later): snooze 10 minutes
router.post("/doses/:id/later", async (req, res) => {
  try {
    const dose = await DoseLog.findByIdAndUpdate(
      req.params.id,
      {
        status: "pending",
        scheduledFor: new Date(Date.now() + 10 * 60 * 1000),
      },
      { new: true },
    );
    if (!dose) return res.status(404).json({ error: "Dose not found" });
    res.json(dose);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
