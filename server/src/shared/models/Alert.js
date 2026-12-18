const mongoose = require("mongoose");

const alertSchema = new mongoose.Schema(
  {
    elderId: { type: mongoose.Schema.Types.ObjectId, ref: "Elder", required: true },
    type: { type: String, enum: ["checkin", "medicine", "cold"], required: true },
    severity: { type: String, enum: ["info", "warning", "urgent"], required: true },
    message: { type: String, required: true },
    seen: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Alert", alertSchema);