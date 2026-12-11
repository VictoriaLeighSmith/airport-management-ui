import { useState } from "react";
import AirlineAdmin from "../components/AirlineAdmin";
import AircraftAdmin from "../components/AircraftAdmin";
import CityAdmin from "../components/CityAdmin";
import AirportAdmin from "../components/AirportAdmin";
import "./admin.css";

function Admin() {
  const sections = [
    "Airlines",
    "Aircraft",
    "Flights",
    "Airports",
    "Gates",
    "Cities",
  ];

  const [activeSection, setActiveSection] = useState("Airlines");

  return (
    <section className="admin-page">
      <h1>Admin Dashboard</h1>

      <div className="admin-buttons">
        {sections.map((section) => {
          return (
            <button
              key={section}
              type="button"
              aria-pressed={activeSection === section}
              onClick={() => setActiveSection(section)}
            >
              {section}
            </button>
          );
        })}
      </div>

      {activeSection === "Airlines" && <AirlineAdmin />}
      {activeSection === "Aircraft" && <AircraftAdmin />}
      {activeSection === "Cities" && <CityAdmin />}
      {activeSection === "Airports" && <AirportAdmin />}

      {activeSection !== "Airlines" &&
        activeSection !== "Aircraft" &&
        activeSection !== "Cities" &&
        activeSection !== "Airports" && <h2>{activeSection}</h2>}
    </section>
  );
}

export default Admin;
