import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        Recipe Finder
      </Link>
      <div className="menu-item">
        <Link to="/" className="menu-link">
          Search Recipes
        </Link>
        <Link to="/random" className="menu-link">
          Random Recipe
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
