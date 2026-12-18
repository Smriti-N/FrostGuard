import { useEffect, useState } from "react";

const API = "http://localhost:5000/api";

export default function WeatherCard() {
  const [elder, setElder] = useState(null);
  const [weather, setWeather] = useState(null);
  const [isCold, setIsCold] = useState(null);

  useEffect(() => {
    fetch(`${API}/elders`)
      .then((r) => r.json())
      .then((list) => {
        if (list.length > 0) {
          setElder(list[0]);
          fetch(`${API}/weather/latest?elderId=${list[0]._id}`)
            .then((r) => r.json())
            .then(setWeather);
        }
      });
  }, []);

  async function checkNow() {
    const res = await fetch(`${API}/weather/check`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ elderId: elder._id }),
    });
    const data = await res.json();
    setWeather({ tempC: data.tempC, thresholdC: data.thresholdC });
    setIsCold(data.isCold);
  }

  if (!elder) return <p>Loading...</p>;

  return (
    <div>
      <h2>{elder.name}, {elder.city}</h2>
      {weather ? (
        <p>Temperature: {weather.tempC}°C (threshold {weather.thresholdC}°C)</p>
      ) : (
        <p>No check yet</p>
      )}
      {isCold !== null && <p>{isCold ? "Cold alert sent!" : "No cold alert."}</p>}
      <button onClick={checkNow}>Check weather now</button>
    </div>
  );
}