import React, { useEffect, useState } from "react";
import api from "../api/axios";
import "../styles/Achievements.css";

const BADGES = [
  { id: "first_log", label: "First Log", icon: "🌱", test: (s) => s.totalEntries >= 1 },
  { id: "streak_3", label: "3-Day Streak", icon: "🔥", test: (s) => s.currentStreak >= 3 },
  { id: "streak_7", label: "7-Day Streak", icon: "⚡", test: (s) => s.currentStreak >= 7 },
  { id: "streak_30", label: "30-Day Streak", icon: "🏆", test: (s) => s.currentStreak >= 30 },
  { id: "consistent", label: "10 Entries Logged", icon: "📈", test: (s) => s.totalEntries >= 10 },
];

const Achievements = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/progress/stats")
      .then(({ data }) => setStats(data))
      .catch(() => setStats(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="muted">Loading achievements...</p>;
  if (!stats) return <p className="muted">Log some progress to start earning badges.</p>;

  const earned = BADGES.filter((b) => b.test(stats));
  const locked = BADGES.filter((b) => !b.test(stats));

  return (
    <div className="achievements">
      <div className="achievements__streak">
        <span className="achievements__flame">🔥</span>
        <div>
          <strong>{stats.currentStreak}</strong> day streak
          <p className="muted" style={{ margin: 0 }}>Longest: {stats.longestStreak} days · {stats.totalEntries} entries logged</p>
        </div>
      </div>

      {stats.weightProgress && (
        <div className="achievements__goal">
          <div className="achievements__goal-bar">
            <div className="achievements__goal-fill" style={{ width: `${stats.weightProgress.percent}%` }} />
          </div>
          <p className="muted" style={{ marginTop: 6 }}>
            {stats.weightProgress.percent}% of the way to your {stats.weightProgress.target}kg goal
          </p>
        </div>
      )}

      <div className="achievements__badges">
        {earned.map((b) => (
          <span key={b.id} className="badge-pill badge-pill--earned" title={b.label}>
            {b.icon} {b.label}
          </span>
        ))}
        {locked.map((b) => (
          <span key={b.id} className="badge-pill badge-pill--locked" title={`Locked: ${b.label}`}>
            {b.icon} {b.label}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Achievements;
