import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { useToast } from "../context/ToastContext";
import "../styles/DietPlan.css";

const MEAL_LABELS = {
  breakfast: "Breakfast",
  lunch: "Lunch",
  dinner: "Dinner",
  snack: "Snack",
};

const mealTotal = (items = []) => items.reduce((sum, i) => sum + (i.calories || 0), 0);

const DietPlan = () => {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");
  const { showToast } = useToast();

  const fetchLatest = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/diet/latest");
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
    setError("");
    setGenerating(true);
    try {
      const { data } = await api.post("/diet/generate");
      setPlan(data);
      showToast("Plan regenerated", "success");
    } catch (err) {
      setError(err.response?.data?.message || "Could not generate a plan.");
    } finally {
      setGenerating(false);
    }
  };

  const handleDownload = () => window.print();

  if (loading) return <div className="container diet-plan"><p className="muted">Loading...</p></div>;

  return (
    <div className="container diet-plan">
      <div className="diet-plan__header no-print">
        <div>
          <p className="eyebrow">Today's plan</p>
          <h1>Your meal plan</h1>
        </div>
        <div className="diet-plan__header-actions">
          {plan && (
            <button className="btn btn-secondary" onClick={handleDownload}>
              Download as PDF
            </button>
          )}
          <button className="btn btn-primary" onClick={handleGenerate} disabled={generating}>
            {generating ? "Regenerating..." : "Regenerate plan"}
          </button>
        </div>
      </div>

      {plan && (
        <div className="diet-plan__print-header">
          <h1>NutriPlan — Daily Meal Plan</h1>
          <p className="muted">
            Target: {plan.targets.calories} kcal · Protein {plan.targets.proteinG}g · Carbs {plan.targets.carbsG}g · Fat {plan.targets.fatG}g
          </p>
        </div>
      )}

      {error && <p className="error-text">{error}</p>}

      {!plan && (
        <div className="card">
          <p className="muted">No plan yet. Head to your dashboard to generate one, or click "Regenerate plan" above.</p>
        </div>
      )}

      {plan && (
        <div className="diet-plan__meals">
          {Object.entries(plan.meals).map(([slot, items]) => (
            <div className="card meal-card" key={slot}>
              <div className="meal-card__header">
                <h3>{MEAL_LABELS[slot] || slot}</h3>
                <span className="badge">{mealTotal(items)} kcal</span>
              </div>
              {items.length === 0 && <p className="muted">No matching foods found for this slot.</p>}
              <ul className="meal-card__list">
                {items.map((item, i) => (
                  <li key={i}>
                    <span>{item.name}</span>
                    <span className="muted">{item.calories} kcal · P{item.macros?.proteinG}g C{item.macros?.carbsG}g F{item.macros?.fatG}g</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DietPlan;
