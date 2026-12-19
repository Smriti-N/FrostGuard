const mongoose = require("mongoose");

const medicineSchema = new mongoose.Schema({
  elderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Elder",
    required: true,
  },
  name: { type: String, required: true },
  notes: { type: String, default: "" },
  times: [{ type: String }], // "HH:mm" in IST, for example "08:30"
  active: { type: Boolean, default: true },
});

module.exports = mongoose.model("Medicine", medicineSchema);
