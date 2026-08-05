import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import "../styles/Onboarding.css";

const EditProfile = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const p = user?.profile || {};

  const [form, setForm] = useState({
    age: p.age || "",
    gender: p.gender || "female",
    heightCm: p.heightCm || "",
    weightKg: p.weightKg || "",
    targetWeightKg: p.targetWeightKg || "",
    activityLevel: p.activityLevel || "moderate",
    goal: p.goal || "maintain",
    dietaryPreference: p.dietaryPreference || "none",
    allergies: (p.allergies || []).join(", "),
  });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        age: Number(form.age),
        heightCm: Number(form.heightCm),
        weightKg: Number(form.weightKg),
        targetWeightKg: form.targetWeightKg ? Number(form.targetWeightKg) : undefined,
        allergies: form.allergies ? form.allergies.split(",").map((a) => a.trim()).filter(Boolean) : [],
      };
      const { data } = await api.put("/users/profile", payload);
      updateUser(data);
      showToast("Profile updated — regenerate your plan to see the changes reflected.", "success");
      navigate("/dashboard");
    } catch (err) {
      showToast(err.response?.data?.message || "Could not update profile", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="onboarding">
      <div className="container onboarding__wrap">
        <div className="card onboarding__card">
          <p className="eyebrow">Your profile</p>
          <h2>Edit your details</h2>
          <p className="muted">Update your stats any time — regenerate your plan afterward for updated targets.</p>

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
                <label htmlFor="targetWeightKg">Target weight (kg)</label>
                <input id="targetWeightKg" name="targetWeightKg" type="number" min="30" max="300" value={form.targetWeightKg} onChange={handleChange} />
              </div>
              <div className="field">
                <label htmlFor="activityLevel">Activity level</label>
                <select id="activityLevel" name="activityLevel" value={form.activityLevel} onChange={handleChange}>
                  <option value="sedentary">Sedentary</option>
                  <option value="light">Light</option>
                  <option value="moderate">Moderate</option>
                  <option value="active">Active</option>
                  <option value="very_active">Very active</option>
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
              <label htmlFor="allergies">Allergies (comma-separated)</label>
              <input id="allergies" name="allergies" type="text" value={form.allergies} onChange={handleChange} />
            </div>

            <button type="submit" className="btn btn-primary btn-block" disabled={saving}>
              {saving ? "Saving..." : "Save changes"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
