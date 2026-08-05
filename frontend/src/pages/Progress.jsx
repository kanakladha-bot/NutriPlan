import React, { useEffect, useState } from "react";
import api from "../api/axios";
import "../styles/Progress.css";

const TrendChart = ({ entries }) => {
  if (entries.length < 2) {
    return <p className="muted">Log at least two entries to see your trend line.</p>;
  }

  const width = 640;
  const height = 220;
  const padding = 32;

  const weights = entries.map((e) => e.weightKg);
  const min = Math.min(...weights) - 1;
  const max = Math.max(...weights) + 1;

  const points = entries.map((entry, i) => {
    const x = padding + (i / (entries.length - 1)) * (width - padding * 2);
    const y = height - padding - ((entry.weightKg - min) / (max - min || 1)) * (height - padding * 2);
    return { x, y, weight: entry.weightKg };
  });

  const path = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height}>
      <path d={path} fill="none" stroke="var(--sage-deep)" strokeWidth="2.5" />
      {points.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="4" fill="var(--turmeric)" stroke="#fff" strokeWidth="1.5" />
        </g>
      ))}
    </svg>
  );
};

const Progress = () => {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ weightKg: "", caloriesConsumed: "", waterIntakeL: "", note: "" });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const fetchProgress = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/progress");
      setEntries(data);
    } catch (err) {
      setEntries([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProgress();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.weightKg) {
      setError("Weight is required.");
      return;
    }
    setSaving(true);
    try {
      await api.post("/progress", {
        weightKg: Number(form.weightKg),
        caloriesConsumed: form.caloriesConsumed ? Number(form.caloriesConsumed) : undefined,
        waterIntakeL: form.waterIntakeL ? Number(form.waterIntakeL) : undefined,
        note: form.note,
      });
      setForm({ weightKg: "", caloriesConsumed: "", waterIntakeL: "", note: "" });
      fetchProgress();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save entry.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    await api.delete(`/progress/${id}`);
    fetchProgress();
  };

  return (
    <div className="container progress-page">
      <p className="eyebrow">Trend</p>
      <h1>Your progress</h1>

      <div className="progress-page__grid">
        <div className="card">
          <h3>Weight trend</h3>
          {loading ? <p className="muted">Loading...</p> : <TrendChart entries={entries} />}
        </div>

        <div className="card">
          <h3>Log today's entry</h3>
          <form onSubmit={handleSubmit}>
            <div className="grid-2">
              <div className="field">
                <label htmlFor="weightKg">Weight (kg)</label>
                <input id="weightKg" name="weightKg" type="number" step="0.1" value={form.weightKg} onChange={handleChange} required />
              </div>
              <div className="field">
                <label htmlFor="caloriesConsumed">Calories consumed</label>
                <input id="caloriesConsumed" name="caloriesConsumed" type="number" value={form.caloriesConsumed} onChange={handleChange} />
              </div>
            </div>
            <div className="grid-2">
              <div className="field">
                <label htmlFor="waterIntakeL">Water intake (L)</label>
                <input id="waterIntakeL" name="waterIntakeL" type="number" step="0.1" value={form.waterIntakeL} onChange={handleChange} />
              </div>
              <div className="field">
                <label htmlFor="note">Note (optional)</label>
                <input id="note" name="note" type="text" value={form.note} onChange={handleChange} placeholder="Felt great today" />
              </div>
            </div>
            {error && <p className="error-text">{error}</p>}
            <button type="submit" className="btn btn-primary btn-block" disabled={saving}>
              {saving ? "Saving..." : "Log entry"}
            </button>
          </form>
        </div>
      </div>

      <div className="card progress-page__history">
        <h3>History</h3>
        {entries.length === 0 && <p className="muted">No entries yet.</p>}
        <ul className="history-list">
          {entries.slice().reverse().map((entry) => (
            <li key={entry._id}>
              <span>{new Date(entry.date).toLocaleDateString()}</span>
              <span>{entry.weightKg} kg</span>
              <span className="muted">{entry.caloriesConsumed ? `${entry.caloriesConsumed} kcal` : "—"}</span>
              <button className="history-list__delete" onClick={() => handleDelete(entry._id)} aria-label="Delete entry">✕</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Progress;
