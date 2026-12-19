import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar({ t, lang, onChangeLang }) {
  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        Recipe Finder
      </Link>
      <div className="menu-item">
        <Link to="/" className="menu-link">
          {t.searchRecipes}
        </Link>
        <Link to="/random" className="menu-link">
          {t.randomRecipe}
        </Link>
        <select
          value={lang}
          onChange={(event) => onChangeLang(event.target.value)}
          aria-label={t.language}
          className="language-select"
        >
          <option value="en">English</option>
          <option value="id">Indonesia</option>
        </select>
      </div>
    </nav>
  );
}

export default Navbar;
