import { useEffect, useState } from "react";

const API = "http://localhost:5000/api";

export default function ColdDayPage() {
  const [elder, setElder] = useState(null);
  const [weather, setWeather] = useState(null);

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

  if (!elder || !weather) return <p style={{ fontSize: 32 }}>...</p>;

  const isCold = weather.tempC < weather.thresholdC;

  return (
    <div style={{ padding: 32, textAlign: "center", fontSize: 40, lineHeight: 1.4 }}>
      <h1 style={{ fontSize: 56 }}>Namaste {elder.name}</h1>
      {isCold ? (
        <p>
          Aaj bahut thand hai. Aapke parivaar ki salah hai ki aaj ghar ke andar rahein.
        </p>
      ) : (
        <p>Aaj mausam theek hai.</p>
      )}
      <p style={{ fontSize: 28 }}>{weather.tempC}°C</p>
    </div>
  );
}