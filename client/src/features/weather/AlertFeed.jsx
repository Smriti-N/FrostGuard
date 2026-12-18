import { useEffect, useState } from "react";

const API = "http://localhost:5000/api";

export default function AlertFeed() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetch(`${API}/elders`)
      .then((r) => r.json())
      .then((list) => {
        if (list.length > 0) {
          fetch(`${API}/alerts?elderId=${list[0]._id}`)
            .then((r) => r.json())
            .then(setAlerts);
        }
      });
  }, []);

  async function markSeen(id) {
    await fetch(`${API}/alerts/${id}/seen`, { method: "PATCH" });
    setAlerts(alerts.map((a) => (a._id === id ? { ...a, seen: true } : a)));
  }

  return (
    <div style={{ marginTop: 24 }}>
      <h2>Alerts</h2>
      {alerts.length === 0 && <p>No alerts yet.</p>}
      {alerts.map((a) => (
        <div key={a._id} style={{ opacity: a.seen ? 0.5 : 1, marginBottom: 8 }}>
          <b>[{a.type} / {a.severity}]</b> {a.message}
          {!a.seen && <button onClick={() => markSeen(a._id)}>Mark seen</button>}
        </div>
      ))}
    </div>
  );
}