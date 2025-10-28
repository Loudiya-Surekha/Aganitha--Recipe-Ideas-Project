// src/api/mealApi.js

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

export async function fetchMeals(query) {
  try {
    const res = await fetch(`${BASE_URL}/filter.php?i=${query}`);
    if (!res.ok) throw new Error("Failed to fetch meals");
    const data = await res.json();
    return data.meals || [];
  } catch (error) {
    throw error;
  }
}

export async function fetchMealDetail(id) {
  try {
    const res = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
    if (!res.ok) throw new Error("Failed to fetch meal details");
    const data = await res.json();
    return data.meals ? data.meals[0] : null;
  } catch (error) {
    throw error;
  }
}
