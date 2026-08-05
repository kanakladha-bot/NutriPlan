import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import PlateChart from "../components/PlateChart";
import BMIGauge from "../components/BMIGauge";
import WaterTracker from "../components/WaterTracker";
import Achievements from "../components/Achievements";
import "../styles/Dashboard.css";

const Dashboard = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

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
    setGenerating(true);
    try {
      const { data } = await api.post("/diet/generate");
      setPlan(data);
      showToast("Your personalized plan is ready", "success");
    } catch (err) {
      showToast(err.response?.data?.message || "Could not generate a plan.", "error");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="dashboard container">
      <p className="eyebrow">Overview</p>
      <h1>Welcome back, {user?.name?.split(" ")[0]}</h1>

      {loading && <p className="muted">Loading your dashboard...</p>}

      {!loading && !plan && (
        <div className="card dashboard__empty">
          <h3>No diet plan yet</h3>
          <p className="muted">Generate your first personalized plan using the smart diet engine.</p>
          <button className="btn btn-primary" onClick={handleGenerate} disabled={generating}>
            {generating ? "Calculating..." : "Generate my plan"}
          </button>
        </div>
      )}

      {!loading && plan && (
        <>
          <div className="dashboard__stats">
            <div className="card stat-card">
              <span className="eyebrow">BMR</span>
              <h2>{plan.targets.bmr}</h2>
              <p className="muted">kcal at rest</p>
            </div>
            <div className="card stat-card">
              <span className="eyebrow">TDEE</span>
              <h2>{plan.targets.tdee}</h2>
              <p className="muted">kcal maintenance</p>
            </div>
            <div className="card stat-card stat-card--accent">
              <span className="eyebrow">Daily target</span>
              <h2>{plan.targets.calories}</h2>
              <p className="muted">kcal / day</p>
            </div>
          </div>

          <div className="dashboard__grid">
            <div className="card">
              <h3>Today's macro plate</h3>
              <PlateChart
                proteinG={plan.targets.proteinG}
                carbsG={plan.targets.carbsG}
                fatG={plan.targets.fatG}
              />
            </div>

            <div className="card">
              <h3>BMI</h3>
              <BMIGauge bmi={plan.targets.bmi} category={plan.targets.bmiCategory} />
            </div>

            <div className="card">
              <WaterTracker />
            </div>
          </div>

          <div className="dashboard__grid dashboard__grid--secondary">
            <div className="card">
              <h3>Achievements</h3>
              <Achievements />
            </div>

            <div className="card">
              <h3>Coach's notes</h3>
              <ul className="tips-list">
                {plan.tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="dashboard__actions">
            <Link to="/diet-plan" className="btn btn-primary">View full meal plan</Link>
            <Link to="/weekly-plan" className="btn btn-secondary">Plan my whole week</Link>
            <button className="btn btn-secondary" onClick={handleGenerate} disabled={generating}>
              {generating ? "Regenerating..." : "Regenerate plan"}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
