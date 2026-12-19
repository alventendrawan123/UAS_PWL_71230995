import { useRecipes } from "../useRecipes";
import "./Random.css";

function Random() {
  const { recipe, isLoading, error, getRandomRecipe } = useRecipes();

  return (
    <div className="random">
      <div className="random-header">
        <h1>Random Recipe</h1>
        <p className="subtitle">Not sure what to cook? Let us pick one for you.</p>
        <button onClick={getRandomRecipe} className="random-button">
          Get a Recipe
        </button>
      </div>

      <div className="recipe-container">
        {isLoading && <p className="info">Loading...</p>}

        {!isLoading && error && <p className="info error">Error: {error}</p>}

        {!isLoading && !error && !recipe && (
          <p className="info">Click "Get a Recipe" to get a random recipe.</p>
        )}

        {!isLoading && !error && recipe && (
          <div className="recipe-detail">
            <img src={recipe.strMealThumb} alt={recipe.strMeal} />
            <div className="recipe-text">
              <h2>{recipe.strMeal}</h2>
              <p>
                <span className="label">Category:</span> {recipe.strCategory}
              </p>
              <p>
                <span className="label">Area:</span> {recipe.strCountry || recipe.strArea}
              </p>
              <h3>Instructions</h3>
              <p className="instructions">{recipe.strInstructions}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Random;
