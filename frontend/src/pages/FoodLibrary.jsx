import React, { useEffect, useState } from "react";
import api from "../api/axios";
import FoodCard from "../components/FoodCard";
import FoodDetailModal from "../components/FoodDetailModal";
import { useToast } from "../context/ToastContext";
import "../styles/FoodLibrary.css";

const CATEGORIES = ["all", "favorites", "breakfast", "lunch", "dinner", "snack", "beverage"];

const FoodLibrary = () => {
  const [foods, setFoods] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedFood, setSelectedFood] = useState(null);
  const { showToast } = useToast();

  const fetchFavorites = async () => {
    try {
      const { data } = await api.get("/users/favorites");
      setFavoriteIds(new Set(data.map((f) => f._id)));
    } catch (err) {
      setFavoriteIds(new Set());
    }
  };

  const fetchFoods = async () => {
    setLoading(true);
    try {
      if (category === "favorites") {
        const { data } = await api.get("/users/favorites");
        setFoods(search ? data.filter((f) => f.name.toLowerCase().includes(search.toLowerCase())) : data);
      } else {
        const params = {};
        if (category !== "all") params.category = category;
        if (search) params.search = search;
        const { data } = await api.get("/foods", { params });
        setFoods(data);
      }
    } catch (err) {
      setFoods([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  useEffect(() => {
    const timeout = setTimeout(fetchFoods, 250);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, search]);

  const handleToggleFavorite = async (foodId) => {
    try {
      const { data } = await api.post(`/users/favorites/${foodId}`);
      setFavoriteIds(new Set(data.favoriteFoods));
      showToast(data.isFavorite ? "Added to favorites" : "Removed from favorites", "success");
      if (category === "favorites") fetchFoods();
    } catch (err) {
      showToast("Could not update favorites", "error");
    }
  };

  return (
    <div className="container food-library">
      <p className="eyebrow">Catalog</p>
      <h1>Food library</h1>

      <div className="food-library__controls">
        <input
          type="text"
          placeholder="Search foods..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="food-library__search"
        />
        <div className="food-library__tabs">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              className={`food-library__tab ${category === c ? "active" : ""}`}
              onClick={() => setCategory(c)}
            >
              {c === "favorites" ? "★ favorites" : c}
            </button>
          ))}
        </div>
      </div>

      {loading && <p className="muted">Loading foods...</p>}

      {!loading && foods.length === 0 && (
        <p className="muted">
          {category === "favorites"
            ? "No favorites yet — tap the star on any food to save it here."
            : "No foods found. Make sure the backend seed script has been run."}
        </p>
      )}

      <div className="food-library__grid">
        {foods.map((food) => (
          <FoodCard
            key={food._id}
            food={food}
            isFavorite={favoriteIds.has(food._id)}
            onToggleFavorite={() => handleToggleFavorite(food._id)}
            onClick={() => setSelectedFood(food)}
          />
        ))}
      </div>

      {selectedFood && (
        <FoodDetailModal
          food={selectedFood}
          isFavorite={favoriteIds.has(selectedFood._id)}
          onToggleFavorite={() => handleToggleFavorite(selectedFood._id)}
          onClose={() => setSelectedFood(null)}
        />
      )}
    </div>
  );
};

export default FoodLibrary;
