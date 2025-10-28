import React, { useEffect, useState } from "react";

export default function MealModal({ id, onClose }) {
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function fetchDetail() {
      setLoading(true);
      try {
        const res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${encodeURIComponent(
            id
          )}`
        );
        const data = await res.json();
        if (mounted) setMeal(data.meals ? data.meals[0] : null);
      } catch (err) {
        if (mounted) setMeal(null);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    fetchDetail();
    return () => (mounted = false);
  }, [id]);

  if (!id) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose} aria-label="Close">
          ×
        </button>
        {loading && <div className="info">Loading meal details…</div>}
        {!loading && !meal && (
          <div className="info">Details not available.</div>
        )}

        {meal && (
          <div className="meal-detail">
            <header className="detail-header">
              <img src={meal.strMealThumb} alt={meal.strMeal} />
              <div>
                <h2>{meal.strMeal}</h2>
                <p>
                  <strong>Category:</strong> {meal.strCategory} —{" "}
                  <strong>Area:</strong> {meal.strArea}
                </p>
              </div>
            </header>

            <section className="ingredients">
              <h3>Ingredients</h3>
              <ul>
                {Array.from({ length: 20 }).map((_, i) => {
                  const ing = meal[`strIngredient${i + 1}`];
                  const measure = meal[`strMeasure${i + 1}`];
                  if (!ing) return null;
                  if (!ing.trim()) return null;
                  return (
                    <li key={i}>
                      {measure ? `${measure} ` : ""} {ing}
                    </li>
                  );
                })}
              </ul>
            </section>

            <section className="instructions">
              <h3>Instructions</h3>
              <p>{meal.strInstructions}</p>
            </section>

            {meal.strYoutube && (
              <section className="video">
                <h3>Video</h3>
                <a href={meal.strYoutube} target="_blank" rel="noreferrer">
                  Watch on YouTube
                </a>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
