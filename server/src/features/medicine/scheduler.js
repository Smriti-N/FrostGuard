const Medicine = require("./models/Medicine");
const DoseLog = require("./models/DoseLog");
const { getIstNow } = require("./utils/istTime");

// Finds medicines due right now (IST) and creates a pending DoseLog for each
async function createDueDoses() {
  const { time, date } = getIstNow();
  const medicines = await Medicine.find({ active: true, times: time });
  const created = [];

  for (const med of medicines) {
    // scheduledFor = today's IST date + this time, stored as a real Date
    const scheduledFor = new Date(`${date}T${time}:00+05:30`);

    // do not create the same dose twice
    const exists = await DoseLog.findOne({
      medicineId: med._id,
      scheduledFor,
    });
    if (exists) continue;

    const dose = await DoseLog.create({
      medicineId: med._id,
      elderId: med.elderId,
      scheduledFor,
    });
    created.push(dose);
  }

  return created;
}

module.exports = { createDueDoses };
