import { Link } from "react-router-dom";
import airplaneHero from "../assets/images/airplane-hero.png";
import "./home.css";

function Home() {
  return (
    <section className="home-hero">
      <div className="home-hero-copy">
        <h1>Arrivals &amp; Departures</h1>
        <p>Check flight times, gates, and statuses by airport.</p>

        <Link to="/flights" className="home-hero-link">
          View Flight Board <span aria-hidden="true">→</span>
        </Link>
      </div>

      <img
        className="home-hero-image"
        src={airplaneHero}
        alt="Passenger jet taking off"
        width="1536"
        height="1024"
      />
    </section>
  );
}

export default Home;
