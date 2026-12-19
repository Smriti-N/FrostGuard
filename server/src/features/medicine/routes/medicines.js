const express = require("express");
const Medicine = require("../models/Medicine");

const router = express.Router();

// Add a medicine
router.post("/", async (req, res) => {
  try {
    const { elderId, name, notes, times } = req.body;
    if (!elderId || !name || !times || times.length === 0) {
      return res
        .status(400)
        .json({ error: "elderId, name and times are required" });
    }
    const medicine = await Medicine.create({ elderId, name, notes, times });
    res.status(201).json(medicine);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// List medicines of one elder
router.get("/", async (req, res) => {
  try {
    const { elderId } = req.query;
    if (!elderId) {
      return res.status(400).json({ error: "elderId is required" });
    }
    const medicines = await Medicine.find({ elderId, active: true });
    res.json(medicines);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
