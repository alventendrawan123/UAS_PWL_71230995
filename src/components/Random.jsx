import { useRecipes } from "../useRecipes";
import "./Random.css";

function Random({ t }) {
  const { recipe, isLoading, error, getRandomRecipe } = useRecipes();

  return (
    <div className="random">
      <div className="random-header">
        <h1>{t.randomRecipe}</h1>
        <p className="subtitle">{t.randomSubtitle}</p>
        <button onClick={getRandomRecipe} className="random-button">
          {t.randomButton}
        </button>
      </div>

      <div className="recipe-container">
        {isLoading && <p className="info">{t.loading}</p>}

        {!isLoading && error && <p className="info error">{t.randomError}</p>}

        {!isLoading && !error && !recipe && (
          <p className="info">{t.randomHint}</p>
        )}

        {!isLoading && !error && recipe && (
          <div className="recipe-detail">
            <img src={recipe.strMealThumb} alt={recipe.strMeal} />
            <div className="recipe-text">
              <h2>{recipe.strMeal}</h2>
              <p>
                <span className="label">{t.category}:</span> {recipe.strCategory}
              </p>
              <p>
                <span className="label">{t.area}:</span> {recipe.strCountry || recipe.strArea}
              </p>
              <h3>{t.instructions}</h3>
              <p className="instructions">{recipe.strInstructions}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Random;
