import { Link } from "react-router-dom";
import "./header.css";

function Header() {
  return (
    <header>
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-logo-container">
            <Link to="/" className="logo-home-link">
              {/* Swap the text for a cute logo */}
              Home
            </Link>
          </div>

          <div className="navbar-links-container">
            <Link to="/flights" className="navbar-links">
              Flights
            </Link>
            <Link to="/admin">Admin</Link>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
