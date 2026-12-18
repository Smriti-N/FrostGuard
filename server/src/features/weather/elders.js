const express = require("express");
const Elder = require("../../shared/models/Elder");

const router = express.Router();

// Create an elder
router.post("/", async (req, res) => {
  try {
    const elder = await Elder.create(req.body);
    res.status(201).json(elder);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// List elders (optionally filter by ?familyId=)
router.get("/", async (req, res) => {
  const filter = req.query.familyId ? { familyId: req.query.familyId } : {};
  const elders = await Elder.find(filter);
  res.json(elders);
});

// Update an elder
router.put("/:id", async (req, res) => {
  try {
    const elder = await Elder.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!elder) return res.status(404).json({ error: "Elder not found" });
    res.json(elder);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;