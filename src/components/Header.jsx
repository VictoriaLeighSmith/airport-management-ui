import { Link } from "react-router-dom";
import "./header.css";
import airplaneIcon from "../assets/icons/airplane.png";

function Header() {
  return (
    <header>
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-logo-container">
            <Link to="/" className="logo-home-link">
              Airside
            </Link>
          </div>

          <div className="navbar-links-container">
            <Link to="/flights" className="navbar-links">
              Flights
            </Link>
            <Link to="/admin" className="navbar-links">
              Admin
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
