import { useState } from "react";
import { useRecipes } from "../useRecipes";
import "./Home.css";

function Home({ t }) {
  const { recipes, isLoading, error, searchRecipes } = useRecipes();
  const [term, setTerm] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const handleChange = (event) => {
    setTerm(event.target.value);
  };

  const onSubmitSearch = (event) => {
    event.preventDefault();
    if (term.trim() === "") return;
    setHasSearched(true);
    searchRecipes(term.trim());
  };

  return (
    <div className="home">
      <div className="search-area">
        <h1>{t.searchRecipes}</h1>
        <p className="subtitle">{t.searchSubtitle}</p>
        <form onSubmit={onSubmitSearch} className="search-form">
          <input
            type="text"
            value={term}
            placeholder={t.searchPlaceholder}
            onChange={handleChange}
            className="search-input"
          />
          <button
            type="submit"
            className="search-button"
            disabled={isLoading}
          >
            {t.searchButton}
          </button>
        </form>
      </div>

      <div className="result-area">
        {isLoading && <p className="info">{t.loading}</p>}

        {!isLoading && error && <p className="info error">{t.searchError}</p>}

        {!isLoading && !error && hasSearched && recipes.length === 0 && (
          <p className="info">{t.noRecipe}</p>
        )}

        {!isLoading && !error && recipes.length > 0 && (
          <div className="card-list">
            {recipes.map((item) => (
              <div className="card" key={item.idMeal}>
                <img src={item.strMealThumb} alt={item.strMeal} />
                <div className="card-body">
                  <h3>{item.strMeal}</h3>
                  <p>
                    <span className="label">{t.category}:</span> {item.strCategory}
                  </p>
                  <p>
                    <span className="label">{t.area}:</span> {item.strCountry || item.strArea}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
