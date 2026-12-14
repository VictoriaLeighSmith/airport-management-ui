import { Link } from "react-router-dom";
import "./header.css";
import paperPlane from "../assets/icons/paper-plane.png";

function Header() {
  return (
    <header className="site-header">
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-logo-container">
            <Link to="/" className="logo-home-link">
              <img src={paperPlane} alt="" className="airplane-icon" />
              AirSide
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
