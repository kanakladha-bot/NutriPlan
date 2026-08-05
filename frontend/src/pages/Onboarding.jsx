import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import "../styles/Onboarding.css";

const Onboarding = () => {
  const { updateUser } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    age: "",
    gender: "female",
    heightCm: "",
    weightKg: "",
    targetWeightKg: "",
    activityLevel: "moderate",
    goal: "maintain",
    dietaryPreference: "none",
    allergies: "",
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const payload = {
        ...form,
        age: Number(form.age),
        heightCm: Number(form.heightCm),
        weightKg: Number(form.weightKg),
        targetWeightKg: form.targetWeightKg ? Number(form.targetWeightKg) : undefined,
        allergies: form.allergies
          ? form.allergies.split(",").map((a) => a.trim()).filter(Boolean)
          : [],
      };
      const { data } = await api.put("/users/profile", payload);
      updateUser(data);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong saving your profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="onboarding">
      <div className="container onboarding__wrap">
        <div className="card onboarding__card">
          <p className="eyebrow">Step 1 of 1</p>
          <h2>Let's calibrate your plan</h2>
          <p className="muted">
            These numbers feed directly into the BMR/TDEE calculation and the meal engine — the more accurate, the better your plan.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="grid-2">
              <div className="field">
                <label htmlFor="age">Age</label>
                <input id="age" name="age" type="number" min="10" max="100" required value={form.age} onChange={handleChange} />
              </div>
              <div className="field">
                <label htmlFor="gender">Gender</label>
                <select id="gender" name="gender" value={form.gender} onChange={handleChange}>
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="grid-2">
              <div className="field">
                <label htmlFor="heightCm">Height (cm)</label>
                <input id="heightCm" name="heightCm" type="number" min="100" max="250" required value={form.heightCm} onChange={handleChange} />
              </div>
              <div className="field">
                <label htmlFor="weightKg">Current weight (kg)</label>
                <input id="weightKg" name="weightKg" type="number" min="30" max="300" required value={form.weightKg} onChange={handleChange} />
              </div>
            </div>

            <div className="grid-2">
              <div className="field">
                <label htmlFor="targetWeightKg">Target weight (kg) — optional</label>
                <input id="targetWeightKg" name="targetWeightKg" type="number" min="30" max="300" value={form.targetWeightKg} onChange={handleChange} />
              </div>
              <div className="field">
                <label htmlFor="activityLevel">Activity level</label>
                <select id="activityLevel" name="activityLevel" value={form.activityLevel} onChange={handleChange}>
                  <option value="sedentary">Sedentary (little/no exercise)</option>
                  <option value="light">Light (1-3 days/week)</option>
                  <option value="moderate">Moderate (3-5 days/week)</option>
                  <option value="active">Active (6-7 days/week)</option>
                  <option value="very_active">Very active (physical job / 2x day)</option>
                </select>
              </div>
            </div>

            <div className="grid-2">
              <div className="field">
                <label htmlFor="goal">Goal</label>
                <select id="goal" name="goal" value={form.goal} onChange={handleChange}>
                  <option value="lose_weight">Lose weight</option>
                  <option value="maintain">Maintain weight</option>
                  <option value="gain_muscle">Gain muscle</option>
                  <option value="gain_weight">Gain weight</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="dietaryPreference">Dietary preference</label>
                <select id="dietaryPreference" name="dietaryPreference" value={form.dietaryPreference} onChange={handleChange}>
                  <option value="none">No restriction</option>
                  <option value="vegetarian">Vegetarian</option>
                  <option value="vegan">Vegan</option>
                  <option value="keto">Keto</option>
                  <option value="high_protein">High protein</option>
                  <option value="low_carb">Low carb</option>
                </select>
              </div>
            </div>

            <div className="field">
              <label htmlFor="allergies">Allergies (comma-separated, optional)</label>
              <input id="allergies" name="allergies" type="text" placeholder="nuts, dairy, gluten" value={form.allergies} onChange={handleChange} />
            </div>

            {error && <p className="error-text">{error}</p>}

            <button type="submit" className="btn btn-primary btn-block" disabled={saving}>
              {saving ? "Saving..." : "Save & build my plan"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
