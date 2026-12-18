import { useState } from "react";

const API = "http://localhost:5000/api";

export default function ElderForm() {
  const [form, setForm] = useState({
    name: "",
    city: "",
    checkinTime: "08:00",
    coldThresholdC: 8,
    familyEmails: "",
  });
  const [message, setMessage] = useState("");

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function save() {
    const body = {
      ...form,
      coldThresholdC: Number(form.coldThresholdC),
      familyEmails: form.familyEmails
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    };
    const res = await fetch(`${API}/elders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    setMessage(res.ok ? `Saved ${data.name}!` : `Error: ${data.error}`);
  }

  return (
    <div style={{ marginTop: 24 }}>
      <h2>Add elder</h2>
      <input name="name" placeholder="Name" value={form.name} onChange={update} /><br />
      <input name="city" placeholder="City" value={form.city} onChange={update} /><br />
      <input name="checkinTime" placeholder="Check-in time (HH:mm)" value={form.checkinTime} onChange={update} /><br />
      <input name="coldThresholdC" type="number" placeholder="Cold threshold (°C)" value={form.coldThresholdC} onChange={update} /><br />
      <input name="familyEmails" placeholder="Family emails, comma separated" value={form.familyEmails} onChange={update} /><br />
      <button onClick={save}>Save elder</button>
      <p>{message}</p>
    </div>
  );
}