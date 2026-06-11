import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));
  const favoritesCount = useSelector(state => state.favorites?.length || 0);

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/">Travel Explorer</Link>
      </div>
      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/destinations">Destinations</Link>
        {!user && (
          <>
            <Link to="/register">Register</Link>

            <Link to="/login">Login</Link>
          </>
        )}
        {user && <Link to="/logout">Logout</Link>}

        <Link to="/favorites" className="nav-favorites">
          Favorites
          {favoritesCount > 0 && (
            <span className="favorites-badge">
              {favoritesCount}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}
export default Navbar;
