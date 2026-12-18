const mongoose = require("mongoose");

const elderSchema = new mongoose.Schema(
  {
    familyId: { type: mongoose.Schema.Types.ObjectId, ref: "FamilyUser" },
    name: { type: String, required: true },
    phone: String,
    language: { type: String, default: "hi" },
    city: { type: String, required: true },
    checkinTime: { type: String, default: "08:00" },
    coldThresholdC: { type: Number, default: 8 },
    familyEmails: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Elder", elderSchema);