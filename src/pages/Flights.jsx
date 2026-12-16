import { useState, useEffect } from "react";
import FlightBoard from "../components/FlightBoard";
import "./flights.css";

function Flights() {
  const [airportOptions, setAirportOptions] = useState(null);
  const [selectedAirportID, setSelectedAirportID] = useState("");
  const [airportError, setAirportError] = useState("");
  const [arrivals, setArrivals] = useState([]);
  const [departures, setDepartures] = useState([]);

  useEffect(() => {
    async function loadAirports() {
      try {
        const response = await fetch("/api/airports");

        if (!response.ok) {
          throw new Error();
        }

        const airports = await response.json();

        setAirportOptions(airports);
        setSelectedAirportID(airports[0]?.id ?? "");
      } catch {
        setAirportError("Could not load airports.");
        setAirportOptions([]);
      }
    }

    loadAirports();
  }, []);

  useEffect(() => {
    if (!selectedAirportID) return;

    async function loadArrivals() {
      try {
        const response = await fetch(
          `/api/flights/arrivals/${selectedAirportID}`,
        );

        if (!response.ok) {
          throw new Error("Could not load arrivals.");
        }

        const flightsFromApi = await response.json();

        setArrivals(
          flightsFromApi.map((flight) => ({
            id: flight.id,
            flightNumber: flight.flightNumber,
            airportName: flight.originAirport?.name ?? "-",
            time: flight.arrivalTime?.slice(11, 16) ?? "-",
            gate: flight.arrivalGate?.gateNumber ?? "-",
            status: flight.status?.replaceAll("_", " ") ?? "-",
          })),
        );
      } catch (error) {
        console.error(error);
      }
    }

    loadArrivals();

    async function loadDepartures() {
      try {
        const response = await fetch(
          `/api/flights/departures/${selectedAirportID}`,
        );

        if (!response.ok) {
          throw new Error("Could not load departures.");
        }

        const flightsFromApi = await response.json();

        setDepartures(
          flightsFromApi.map((flight) => ({
            id: flight.id,
            flightNumber: flight.flightNumber,
            airportName: flight.destinationAirport?.name ?? "—",
            time: flight.departureTime?.slice(11, 16) ?? "—",
            gate: flight.departureGate?.gateNumber ?? "—",
            status: flight.status?.replaceAll("_", " ") ?? "—",
          })),
        );
      } catch (error) {
        console.error(error);
      }
    }

    loadDepartures();
  }, [selectedAirportID]);

  return (
    <section className="flights-page">
      <h2>Flight Board</h2>

      {airportError && (
        <p role="alert">
          <span className="flight-error-badge">{airportError}</span>
        </p>
      )}

      <FlightBoard
        departures={departures}
        arrivals={arrivals}
        airportPicker={
          <label className="airport-picker">
            Select an Airport:
            <select
              value={selectedAirportID}
              onChange={(event) =>
                setSelectedAirportID(Number(event.target.value))
              }
              disabled={!airportOptions?.length}
            >
              {!airportOptions?.length && (
                <option value="">
                  {airportOptions === null
                    ? "Loading airports ..."
                    : "No airports available"}
                </option>
              )}

              {airportOptions?.map((airport) => (
                <option key={airport.id} value={airport.id}>
                  {airport.name} ({airport.code})
                </option>
              ))}
            </select>
          </label>
        }
      />
    </section>
  );
}

export default Flights;
