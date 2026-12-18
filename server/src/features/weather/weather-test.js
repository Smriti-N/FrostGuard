async function getMinTemp(city) {
  const geoRes = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
  );
  const geo = await geoRes.json();
  const { latitude, longitude, name } = geo.results[0];

  const wRes = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_min&timezone=Asia%2FKolkata&forecast_days=1`
  );
  const w = await wRes.json();
  console.log(`${name}: minimum today = ${w.daily.temperature_2m_min[0]} °C`);
}

getMinTemp("Deoghar");