import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { useToast } from "../context/ToastContext";
import "../styles/WeeklyPlan.css";

const MEAL_LABELS = { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner", snack: "Snack" };

const WeeklyPlan = () => {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [activeDay, setActiveDay] = useState(0);
  const { showToast } = useToast();

  const fetchLatest = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/diet/week/latest");
      setPlan(data);
    } catch (err) {
      setPlan(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLatest();
  }, []);

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      const { data } = await api.post("/diet/generate-week");
      setPlan(data);
      setActiveDay(0);
      showToast("Your 7-day plan is ready", "success");
    } catch (err) {
      showToast(err.response?.data?.message || "Could not generate weekly plan", "error");
    } finally {
      setGenerating(false);
    }
  };

  if (loading) return <div className="container weekly-plan"><p className="muted">Loading...</p></div>;

  return (
    <div className="container weekly-plan">
      <div className="weekly-plan__header">
        <div>
          <p className="eyebrow">7-day outlook</p>
          <h1>Weekly meal plan</h1>
        </div>
        <button className="btn btn-primary" onClick={handleGenerate} disabled={generating}>
          {generating ? "Building your week..." : "Generate weekly plan"}
        </button>
      </div>

      {!plan && (
        <div className="card">
          <p className="muted">No weekly plan yet. Click "Generate weekly plan" to build all 7 days at once, each varied so meals don't repeat.</p>
        </div>
      )}

      {plan && (
        <>
          <div className="weekly-plan__tabs">
            {plan.days.map((d, i) => (
              <button
                key={d.day}
                className={`weekly-plan__tab ${activeDay === i ? "active" : ""}`}
                onClick={() => setActiveDay(i)}
              >
                {d.day.slice(0, 3)}
              </button>
            ))}
          </div>

          {plan.days[activeDay] && (
            <div className="weekly-plan__body">
              <div className="weekly-plan__day-summary">
                <h2>{plan.days[activeDay].day}</h2>
                <span className="badge">{plan.days[activeDay].totalCalories} kcal total</span>
              </div>

              <div className="weekly-plan__meals">
                {Object.entries(plan.days[activeDay].meals).map(([slot, items]) => (
                  <div className="card meal-card" key={slot}>
                    <h3>{MEAL_LABELS[slot] || slot}</h3>
                    <ul className="meal-card__list">
                      {items.map((item, i) => (
                        <li key={i}>
                          <span>{item.name}</span>
                          <span className="muted">{item.calories} kcal</span>
                        </li>
                      ))}
                      {items.length === 0 && <li><span className="muted">No matching foods</span></li>}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default WeeklyPlan;
