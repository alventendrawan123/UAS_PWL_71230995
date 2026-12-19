import { useState } from "react";

// Endpoint backend (backend/server.js) yang mengambil data dari TheMealDB
const BASE_URL = "/api/recipes";

export const useRecipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [recipe, setRecipe] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Cari resep berdasarkan kata kunci (dipakai di Home.jsx)
  const searchRecipes = async (term) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await fetch(
        `${BASE_URL}/search?s=${encodeURIComponent(term)}`
      );

      // Cek status dulu, karena body respons gagal belum tentu JSON
      if (!response.ok) {
        throw new Error("Failed to fetch recipes");
      }

      // meals berupa array kosong jika tidak ada hasil
      const result = await response.json();
      setRecipes(result.meals || []);
    } catch (error) {
      setRecipes([]);
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Ambil satu resep acak (dipakai di Random.jsx)
  const getRandomRecipe = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await fetch(`${BASE_URL}/random`);

      if (!response.ok) {
        throw new Error("Failed to fetch a random recipe");
      }

      const result = await response.json();
      if (!result.meals) {
        throw new Error("Failed to fetch a random recipe");
      }
      setRecipe(result.meals[0]);
    } catch (error) {
      setRecipe(null);
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    recipes,
    recipe,
    isLoading,
    error,
    searchRecipes,
    getRandomRecipe,
  };
};
