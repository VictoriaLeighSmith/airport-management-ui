import { useState } from "react";
import FlightBoard from "../components/FlightBoard";
import "./flights.css";

function Flights() {
  /* Mock Data for Testing */
  const mockFlight = {
    id: 1,
    flightNumber: "AC 999",
    origin: { id: 1, name: "St. John's", code: "YYT" },
    destination: { id: 2, name: "Halifax Stanfield", code: "YHZ" },
  };

  const airportOptions = [mockFlight.origin, mockFlight.destination];

  const [selectedAirportID, setSelectedAirportID] = useState(
    mockFlight.origin.id,
  );

  const boardsByAirportId = {
    [mockFlight.origin.id]: {
      arrivals: [],
      departures: [
        {
          id: mockFlight.id,
          flightNumber: mockFlight.flightNumber,
          airportName: mockFlight.destination.name,
          time: "10:30pm",
          gate: "7",
          status: "Delayed",
        },
      ],
    },
    [mockFlight.destination.id]: {
      arrivals: [
        {
          id: mockFlight.id,
          flightNumber: mockFlight.flightNumber,
          airportName: mockFlight.origin.name,
          time: "12:45am",
          gate: "—",
          status: "Delayed",
        },
      ],
      departures: [],
    },
  };

  const selectedBoard = boardsByAirportId[selectedAirportID];

  return (
    <section className="flights-page">
      <div className="flights-page-header">
        <h1>Flight Board</h1>

        <label>
          Airport
          <select
            value={selectedAirportID}
            onChange={(event) =>
              setSelectedAirportID(Number(event.target.value))
            }
          >
            {airportOptions.map((airport) => {
              return (
                <option key={airport.id} value={airport.id}>
                  {airport.name} ({airport.code})
                </option>
              );
            })}
          </select>
        </label>
      </div>

      <FlightBoard
        departures={selectedBoard.departures}
        arrivals={selectedBoard.arrivals}
      />
    </section>
  );
}

export default Flights;
