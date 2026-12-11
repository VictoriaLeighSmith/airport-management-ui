import { useState } from "react";
import "./flightboard.css";

function FlightBoard({ departures, arrivals, airportPicker }) {
  const [view, setView] = useState("arrivals");

  const isArrivals = view === "arrivals";
  const visibleFlights = isArrivals ? arrivals : departures;

  return (
    <>
      <div className="flight-board-controls">
        {airportPicker}

        <div className="flight-board-buttons">
          <button
            type="button"
            aria-pressed={isArrivals}
            onClick={() => setView("arrivals")}
          >
            Arrivals
          </button>

          <button
            type="button"
            aria-pressed={!isArrivals}
            onClick={() => setView("departures")}
          >
            Departures
          </button>
        </div>
      </div>

      <div className="flight-table-card">
        <table className="flight-table">
          <thead>
            <tr>
              <th>Flight</th>
              <th>{isArrivals ? "From" : "To"}</th>
              <th>Time</th>
              <th>Gate</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {visibleFlights.length === 0 ? (
              <tr>
                <td colSpan={5}>
                  {isArrivals
                    ? "No arrivals scheduled."
                    : "No departures scheduled."}
                </td>
              </tr>
            ) : (
              visibleFlights.map((flight) => (
                <tr key={flight.id}>
                  <td>{flight.flightNumber}</td>
                  <td>{flight.airportName}</td>
                  <td>{flight.time}</td>
                  <td>{flight.gate}</td>
                  <td>{flight.status}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default FlightBoard;
