const Elder = require("../../shared/models/Elder");
const WeatherCheck = require("../../shared/models/WeatherCheck");

const { sendAlert } = require("../../shared/alerts");
async function getMinTemp(city) {
  const geoRes = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
  );
  const geo = await geoRes.json();
  if (!geo.results || geo.results.length === 0) {
    throw new Error(`City not found: ${city}`);
  }
  const { latitude, longitude } = geo.results[0];

  const wRes = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_min&timezone=Asia%2FKolkata&forecast_days=1`
  );
  const w = await wRes.json();
  return w.daily.temperature_2m_min[0];
}

async function checkElderWeather(elderId) {
  const elder = await Elder.findById(elderId);
  if (!elder) throw new Error("Elder not found");

  const tempC = await getMinTemp(elder.city);
  const isCold = tempC < elder.coldThresholdC;
  const date = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

  const check = await WeatherCheck.create({
    elderId: elder._id,
    date,
    tempC,
    thresholdC: elder.coldThresholdC,
    notified: false,
  });

    if (isCold) {
    await sendAlert({
      elderId: elder._id,
      type: "cold",
      severity: "warning",
      message: `Aaj ${elder.city} mein sabse kam temperature ${tempC}°C hai. ${elder.name} ko ghar ke andar rehne ki salah dein.`,
    });
    check.notified = true;
    await check.save();
  }

  return { check, isCold };
}

module.exports = { getMinTemp, checkElderWeather };