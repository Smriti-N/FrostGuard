require("dotenv").config({ path: __dirname + "/../../.env" });
const mongoose = require("mongoose");
const { sendAlert } = require("./alerts");

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const alert = await sendAlert({
    elderId: "6b2584a2877c9905f16e667f",
    type: "cold",
    severity: "info",
    message: "Test alert from Person C",
  });
  console.log("Saved alert id:", alert._id.toString());
  await mongoose.disconnect();
})();