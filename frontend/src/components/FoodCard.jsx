import React from "react";
import "../styles/FoodCard.css";

const FoodCard = ({ food, isFavorite, onToggleFavorite, onClick }) => {
  return (
    <div className="food-card" onClick={onClick} role="button" tabIndex={0}>
      <div className="food-card__emoji">{food.imageEmoji || "🍽️"}</div>
      <div className="food-card__body">
        <div className="food-card__title-row">
          <h3>{food.name}</h3>
          {onToggleFavorite && (
            <button
              className={`food-card__fav ${isFavorite ? "is-favorite" : ""}`}
              onClick={(e) => { e.stopPropagation(); onToggleFavorite(); }}
              aria-label="Toggle favorite"
            >
              {isFavorite ? "★" : "☆"}
            </button>
          )}
        </div>
        <p className="muted">{food.servingSize} · {food.caloriesPerServing} kcal</p>
        <div className="food-card__macros">
          <span>P {food.macros?.proteinG ?? 0}g</span>
          <span>C {food.macros?.carbsG ?? 0}g</span>
          <span>F {food.macros?.fatG ?? 0}g</span>
        </div>
        <div className="food-card__tags">
          {food.tags?.map((tag) => (
            <span key={tag} className="badge">{tag.replace("_", " ")}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
