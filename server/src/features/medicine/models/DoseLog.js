const mongoose = require("mongoose");

const doseLogSchema = new mongoose.Schema({
  medicineId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Medicine",
    required: true,
  },
  elderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Elder",
    required: true,
  },
  scheduledFor: { type: Date, required: true },
  status: {
    type: String,
    enum: ["pending", "taken", "later", "missed"],
    default: "pending",
  },
});

module.exports = mongoose.model("DoseLog", doseLogSchema);
