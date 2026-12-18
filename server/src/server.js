require("dotenv").config({ path: __dirname + "/../.env" });
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/elders", require("../src/features/weather/elders"));
app.use("/api/weather", require("../src/features/weather/weatherRoutes"));
app.use("/api/alerts", require("./shared/alertRoutes"));

app.get("/api/health", (req, res) => {
  res.json({ ok: true, message: "FrostGuard server is running" });
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error("MongoDB connection failed:", err.message));