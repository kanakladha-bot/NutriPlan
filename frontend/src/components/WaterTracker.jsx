import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { useToast } from "../context/ToastContext";
import "../styles/WaterTracker.css";

const GOAL_L = 3;
const QUICK_ADD = [0.25, 0.5, 1];

const WaterTracker = () => {
  const [waterL, setWaterL] = useState(0);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  const fetchToday = async () => {
    try {
      const { data } = await api.get("/progress/today");
      setWaterL(data?.waterIntakeL || 0);
    } catch (err) {
      setWaterL(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchToday();
  }, []);

  const addWater = async (amount) => {
    // optimistic update
    setWaterL((w) => Math.max(0, w + amount));
    try {
      const { data } = await api.patch("/progress/water", { amountL: amount });
      setWaterL(data.waterIntakeL || 0);
      if (amount > 0) showToast(`Logged +${amount}L water`, "success");
    } catch (err) {
      showToast("Could not update water intake", "error");
      fetchToday();
    }
  };

  const percent = Math.min(100, Math.round((waterL / GOAL_L) * 100));

  return (
    <div className="water-tracker">
      <div className="water-tracker__visual">
        <svg width="90" height="120" viewBox="0 0 90 120">
          <defs>
            <clipPath id="bottleClip">
              <path d="M28 6 h34 v14 l10 12 v78 a6 6 0 0 1 -6 6 h-42 a6 6 0 0 1 -6 -6 v-78 l10 -12 z" />
            </clipPath>
          </defs>
          <path
            d="M28 6 h34 v14 l10 12 v78 a6 6 0 0 1 -6 6 h-42 a6 6 0 0 1 -6 -6 v-78 l10 -12 z"
            fill="none"
            stroke="var(--sky)"
            strokeWidth="2.5"
          />
          <rect
            x="16"
            y={116 - Math.max(4, (percent / 100) * 96)}
            width="58"
            height={Math.max(4, (percent / 100) * 96)}
            fill="var(--sky)"
            opacity="0.75"
            clipPath="url(#bottleClip)"
          />
        </svg>
      </div>
      <div className="water-tracker__info">
        <h3>Water intake</h3>
        {loading ? (
          <p className="muted">Loading...</p>
        ) : (
          <>
            <p><strong>{waterL.toFixed(2)}L</strong> <span className="muted">/ {GOAL_L}L goal</span></p>
            <div className="water-tracker__bar">
              <div className="water-tracker__fill" style={{ width: `${percent}%` }} />
            </div>
            <div className="water-tracker__buttons">
              {QUICK_ADD.map((amt) => (
                <button key={amt} className="btn btn-secondary water-tracker__btn" onClick={() => addWater(amt)}>
                  +{amt}L
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default WaterTracker;
