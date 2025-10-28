import React from 'react'


export default function MealCard({ meal, onOpen }) {
return (
<article className="meal-card" onClick={onOpen} role="button" tabIndex={0}>
<img src={meal.strMealThumb} alt={meal.strMeal} />
<div className="meal-info">
<h3>{meal.strMeal}</h3>
<small>ID: {meal.idMeal}</small>
</div>
</article>
)
}