import React from "react";
import { Link } from "react-router-dom";
import "../styles/Landing.css";

const Landing = () => {
  return (
    <div className="landing">
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <p className="eyebrow">A field guide to eating well</p>
            <h1>
              Your body,<br />
              <span className="hero__accent">charted &amp; understood.</span>
            </h1>
            <p className="hero__lede">
              NutriPlan runs your age, activity, and goals through a real metabolic
              formula — then plates up a full day of meals built for you. No fads,
              just the numbers, explained.
            </p>
            <div className="hero__ctas">
              <Link to="/register" className="btn btn-primary">Build my plan</Link>
              <Link to="/login" className="btn btn-secondary">I have an account</Link>
            </div>
          </div>

          <div className="hero__plate" aria-hidden="true">
            <svg viewBox="0 0 320 320" width="100%" height="100%">
              <circle cx="160" cy="160" r="150" fill="#fff" stroke="var(--line)" />
              <path d="M160 160 L160 10 A150 150 0 0 1 289.9 235 Z" fill="var(--berry)" opacity="0.85" />
              <path d="M160 160 L289.9 235 A150 150 0 0 1 90 297 Z" fill="var(--turmeric)" opacity="0.9" />
              <path d="M160 160 L90 297 A150 150 0 0 1 160 10 Z" fill="var(--sky)" opacity="0.85" />
              <circle cx="160" cy="160" r="64" fill="var(--paper)" stroke="var(--line)" />
              <text x="160" y="155" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="22" fontWeight="700" fill="var(--ink)">Your</text>
              <text x="160" y="178" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="22" fontWeight="700" fill="var(--ink)">plate</text>
            </svg>
          </div>
        </div>
      </section>

      <section className="container stats-strip">
        <div className="stats-strip__item">
          <span className="stats-strip__num">33+</span>
          <span className="muted">catalog foods</span>
        </div>
        <div className="stats-strip__item">
          <span className="stats-strip__num">5</span>
          <span className="muted">diet types supported</span>
        </div>
        <div className="stats-strip__item">
          <span className="stats-strip__num">7-day</span>
          <span className="muted">meal planning</span>
        </div>
        <div className="stats-strip__item">
          <span className="stats-strip__num">100%</span>
          <span className="muted">real metabolic math</span>
        </div>
      </section>

      <section className="container how">
        <p className="eyebrow">How it works</p>
        <div className="how__grid">
          <div className="how__step">
            <span className="how__num">01</span>
            <h3>Tell us your stats</h3>
            <p>Age, height, weight, activity level, and your goal — lose, maintain, or gain.</p>
          </div>
          <div className="how__step">
            <span className="how__num">02</span>
            <h3>We run the science</h3>
            <p>Mifflin-St Jeor BMR, TDEE from activity, and a macro split tuned to your goal.</p>
          </div>
          <div className="how__step">
            <span className="how__num">03</span>
            <h3>Get your day — or week — plated</h3>
            <p>Breakfast to snack, matched to your calories, preferences, and rotated across all 7 days.</p>
          </div>
        </div>
      </section>

      <section className="container features">
        <div className="feature-card">
          <h3>🧭 Personalized targets</h3>
          <p>Real BMR/TDEE math and a BMI gauge — not a generic 2000-calorie guess.</p>
        </div>
        <div className="feature-card">
          <h3>🥗 Diet-aware meal building</h3>
          <p>Vegetarian, vegan, keto, high-protein, low-carb — and allergy filtering.</p>
        </div>
        <div className="feature-card">
          <h3>📅 Weekly meal plans</h3>
          <p>Generate a full varied 7-day plan, tabbed by day, in one click.</p>
        </div>
        <div className="feature-card">
          <h3>💧 Water & habit tracking</h3>
          <p>Quick-add water intake and watch your daily goal fill up in real time.</p>
        </div>
        <div className="feature-card">
          <h3>🔥 Streaks & achievements</h3>
          <p>Earn badges for consistency and track your weight-goal progress visually.</p>
        </div>
        <div className="feature-card">
          <h3>★ Favorites & food detail</h3>
          <p>Save go-to foods and tap any item for a full macro breakdown.</p>
        </div>
        <div className="feature-card">
          <h3>📈 Progress trend charts</h3>
          <p>Log weight and calories, and watch your custom-built trend line move.</p>
        </div>
        <div className="feature-card">
          <h3>🌙 Light & dark mode</h3>
          <p>A calm, paper-inspired theme that switches instantly, day or night.</p>
        </div>
        <div className="feature-card">
          <h3>📄 Export your plan</h3>
          <p>Download any day's meal plan as a clean, print-ready PDF.</p>
        </div>
      </section>
    </div>
  );
};

export default Landing;
