import React from "react";
import "../styles/FoodDetailModal.css";

const FoodDetailModal = ({ food, isFavorite, onToggleFavorite, onClose }) => {
  if (!food) return null;

  const totalCal = food.caloriesPerServing || 1;
  const macroBars = [
    { label: "Protein", grams: food.macros?.proteinG || 0, cal: (food.macros?.proteinG || 0) * 4, color: "var(--berry)" },
    { label: "Carbs", grams: food.macros?.carbsG || 0, cal: (food.macros?.carbsG || 0) * 4, color: "var(--turmeric)" },
    { label: "Fat", grams: food.macros?.fatG || 0, cal: (food.macros?.fatG || 0) * 9, color: "var(--sky)" },
  ];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>

        <div className="modal-card__header">
          <span className="modal-card__emoji">{food.imageEmoji}</span>
          <div>
            <h2>{food.name}</h2>
            <p className="muted">{food.servingSize} · {food.caloriesPerServing} kcal</p>
          </div>
          <button
            className={`modal-card__fav ${isFavorite ? "is-favorite" : ""}`}
            onClick={onToggleFavorite}
            aria-label="Toggle favorite"
          >
            {isFavorite ? "★" : "☆"}
          </button>
        </div>

        {food.description && <p className="modal-card__desc">{food.description}</p>}

        <div className="modal-card__macros">
          {macroBars.map((m) => (
            <div key={m.label} className="modal-card__macro-row">
              <span className="modal-card__macro-label">{m.label}</span>
              <div className="modal-card__macro-bar">
                <div
                  className="modal-card__macro-fill"
                  style={{ width: `${Math.min(100, (m.cal / totalCal) * 100)}%`, background: m.color }}
                />
              </div>
              <span className="muted">{m.grams}g</span>
            </div>
          ))}
        </div>

        <div className="modal-card__tags">
          {food.tags?.map((tag) => (
            <span key={tag} className="badge">{tag.replace("_", " ")}</span>
          ))}
          {food.allergens?.map((a) => (
            <span key={a} className="badge" style={{ background: "var(--berry)", color: "#fff" }}>contains {a}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FoodDetailModal;
