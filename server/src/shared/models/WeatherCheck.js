const mongoose = require("mongoose");

const weatherCheckSchema = new mongoose.Schema(
  {
    elderId: { type: mongoose.Schema.Types.ObjectId, ref: "Elder", required: true },
    date: { type: String, required: true }, // YYYY-MM-DD in IST
    tempC: { type: Number, required: true },
    thresholdC: { type: Number, required: true },
    notified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("WeatherCheck", weatherCheckSchema);