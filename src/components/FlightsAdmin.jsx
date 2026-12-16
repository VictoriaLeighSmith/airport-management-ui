import { useEffect, useState, useRef } from "react";

function FlightsAdmin() {
  const [flights, setFlights] = useState([]);
  const [flightNumber, setFlightNumber] = useState("");
  const [airlines, setAirlines] = useState([]);
  const [airlineId, setAirlineId] = useState("");
  const [aircraft, setAircraft] = useState([]);
  const [aircraftId, setAircraftId] = useState("");
  const [airports, setAirports] = useState([]);
  const [originAirportId, setOriginAirportId] = useState("");
  const [destinationAirportId, setDestinationAirportId] = useState("");
  const [gates, setGates] = useState(null);
  const [gateLoadError, setGateLoadError] = useState("");
  const [departureGateId, setDepartureGateId] = useState("");
  const [arrivalGateId, setArrivalGateId] = useState("");
  const [departureTime, setDepartureTime] = useState("");
  const [arrivalTime, setArrivalTime] = useState("");
  const [status, setStatus] = useState("ON_TIME");
  const [saveError, setSaveError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [editingFlightId, setEditingFlightId] = useState(null);
  const flightDialog = useRef(null);

  useEffect(() => {
    async function loadFlights() {
      try {
        const response = await fetch("/api/flights");

        if (!response.ok) {
          throw new Error("Could not load flights.");
        }

        const flightsFromApi = await response.json();
        setFlights(flightsFromApi);
      } catch (error) {
        console.error(error);
      }
    }

    loadFlights();

    async function loadAirlines() {
      try {
        const response = await fetch("/api/airlines");
        if (!response.ok) throw new Error("Could not load airlines.");

        setAirlines(await response.json());
      } catch (error) {
        console.error(error);
      }
    }

    loadAirlines();

    async function loadAircraft() {
      try {
        const response = await fetch("/api/aircraft");
        if (!response.ok) throw new Error("Could not load aircraft.");

        setAircraft(await response.json());
      } catch (error) {
        console.error(error);
      }
    }

    loadAircraft();

    async function loadGates() {
      try {
        const response = await fetch("/api/gates");
        if (!response.ok) throw new Error();
        setGates(await response.json());
      } catch {
        setGateLoadError("Could not load gate options.");
      }
    }

    loadGates();

    async function loadAirports() {
      try {
        const response = await fetch("/api/airports");
        if (!response.ok) throw new Error("Could not load airports.");

        setAirports(await response.json());
      } catch (error) {
        console.error(error);
      }
    }

    loadAirports();
  }, []);

  async function handleSaveFlight(event) {
    event.preventDefault();
    if (isSaving) return;

    setSaveError("");
    setIsSaving(true);

    const isEditing = editingFlightId !== null;
    const url = isEditing ? `/api/flights/${editingFlightId}` : "/api/flights";

    try {
      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          flightNumber: flightNumber.trim(),
          airline: { id: Number(airlineId) },
          aircraft: { id: Number(aircraftId) },
          originAirport: { id: Number(originAirportId) },
          destinationAirport: { id: Number(destinationAirportId) },
          departureGate: departureGateId
            ? { id: Number(departureGateId) }
            : null,
          arrivalGate: arrivalGateId ? { id: Number(arrivalGateId) } : null,
          departureTime,
          arrivalTime,
          status,
        }),
      });

      if (!response.ok) {
        throw new Error("Could not save flight.");
      }

      const savedFlight = await response.json();
      setFlights((currentFlights) =>
        isEditing
          ? currentFlights.map((flight) =>
              flight.id === savedFlight.id ? savedFlight : flight,
            )
          : [...currentFlights, savedFlight],
      );

      setFlightNumber("");
      setAirlineId("");
      setAircraftId("");
      setOriginAirportId("");
      setDestinationAirportId("");
      setDepartureGateId("");
      setArrivalGateId("");
      setDepartureTime("");
      setArrivalTime("");
      setStatus("ON_TIME");
      flightDialog.current?.close();
    } catch {
      setSaveError("Could not save flight.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDeleteFlight(flight) {
    if (!window.confirm(`Delete flight ${flight.flightNumber}?`)) return;

    setDeleteError("");

    try {
      const response = await fetch(`/api/flights/${flight.id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error();

      setFlights((currentFlights) =>
        currentFlights.filter((item) => item.id !== flight.id),
      );
    } catch {
      setDeleteError(`Could not delete flight ${flight.flightNumber}.`);
    }
  }

  function openFlightDialog(flight = null) {
    if (isSaving) return;

    setEditingFlightId(flight?.id ?? null);
    setSaveError("");

    setFlightNumber(flight?.flightNumber ?? "");
    setAirlineId(String(flight?.airline?.id ?? ""));
    setAircraftId(String(flight?.aircraft?.id ?? ""));
    setOriginAirportId(String(flight?.originAirport?.id ?? ""));
    setDestinationAirportId(String(flight?.destinationAirport?.id ?? ""));
    setDepartureGateId(String(flight?.departureGate?.id ?? ""));
    setArrivalGateId(String(flight?.arrivalGate?.id ?? ""));
    setDepartureTime(flight?.departureTime?.slice(0, 16) ?? "");
    setArrivalTime(flight?.arrivalTime?.slice(0, 16) ?? "");
    setStatus(flight?.status ?? "ON_TIME");

    flightDialog.current.showModal();
  }

  return (
    <>
      <button
        type="button"
        className="admin-add-button"
        onClick={() => openFlightDialog()}
      >
        Add Flight
      </button>

      <dialog ref={flightDialog} aria-labelledby="flight-dialog-title">
        <h2 id="flight-dialog-title">
          {editingFlightId === null ? "Add Flight" : "Edit Flight"}
        </h2>

        <form onSubmit={handleSaveFlight}>
          <label>
            Flight Number
            <input
              type="text"
              value={flightNumber}
              onChange={(event) => setFlightNumber(event.target.value)}
              placeholder="AC 123"
              required
            />
          </label>

          <label>
            Airline
            <select
              value={airlineId}
              onChange={(event) => {
                setAirlineId(event.target.value);
                setAircraftId("");
              }}
              required
            >
              <option value="">Select an Airline</option>
              {airlines.map((airline) => (
                <option key={airline.id} value={airline.id}>
                  {airline.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Aircraft
            <select
              value={aircraftId}
              onChange={(event) => setAircraftId(event.target.value)}
              disabled={!airlineId}
              required
            >
              <option value="">
                {airlineId ? "Select an aircraft" : "Select an airline first"}
              </option>
              {aircraft
                .filter((plane) => plane.airline?.id === Number(airlineId))
                .map((plane) => (
                  <option key={plane.id} value={plane.id}>
                    {plane.type}
                  </option>
                ))}
            </select>
          </label>

          <label>
            From
            <select
              value={originAirportId}
              onChange={(event) => {
                const newOriginId = event.target.value;
                setOriginAirportId(newOriginId);
                setDepartureGateId("");

                if (newOriginId === destinationAirportId) {
                  setDestinationAirportId("");
                  setArrivalGateId("");
                }
              }}
              required
            >
              <option value="">Select an Origin Airport</option>
              {airports.map((airport) => (
                <option key={airport.id} value={airport.id}>
                  {airport.name} ({airport.code})
                </option>
              ))}
            </select>
          </label>

          <label>
            To
            <select
              value={destinationAirportId}
              onChange={(event) => {
                setDestinationAirportId(event.target.value);
                setArrivalGateId("");
              }}
              required
            >
              <option value="">Select a Destination Airport</option>
              {airports
                .filter((airport) => airport.id !== Number(originAirportId))
                .map((airport) => (
                  <option key={airport.id} value={airport.id}>
                    {airport.name} ({airport.code})
                  </option>
                ))}
            </select>
          </label>

          {gateLoadError && (
            <p role="alert">
              <span className="flight-error-badge">{gateLoadError}</span>
            </p>
          )}

          <label>
            Departure Gate
            <select
              value={departureGateId}
              onChange={(event) => setDepartureGateId(event.target.value)}
              disabled={!originAirportId || gates === null}
            >
              <option value="">No Gate Assigned</option>
              {gates
                ?.filter((gate) => gate.airport?.id === Number(originAirportId))
                .map((gate) => (
                  <option key={gate.id} value={gate.id}>
                    {gate.gateNumber}
                  </option>
                ))}
            </select>
          </label>

          <label>
            Arrival Gate
            <select
              value={arrivalGateId}
              onChange={(event) => setArrivalGateId(event.target.value)}
              disabled={!destinationAirportId || gates === null}
            >
              <option value="">No Gate Assigned</option>
              {gates
                ?.filter(
                  (gate) => gate.airport?.id === Number(destinationAirportId),
                )
                .map((gate) => (
                  <option key={gate.id} value={gate.id}>
                    {gate.gateNumber}
                  </option>
                ))}
            </select>
          </label>

          <label>
            Departure Time
            <input
              type="datetime-local"
              value={departureTime}
              onChange={(event) => setDepartureTime(event.target.value)}
              required
            />
          </label>

          <label>
            Arrival Time
            <input
              type="datetime-local"
              value={arrivalTime}
              onChange={(event) => setArrivalTime(event.target.value)}
              required
            />
          </label>

          <label>
            Status
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              <option value="ON_TIME">On Time</option>
              <option value="DELAYED">Delayed</option>
              <option value="CANCELLED">Cancelled</option>
              <option value="BOARDING">Boarding</option>
              <option value="DEPARTED">Departed</option>
              <option value="ARRIVED">Arrived</option>
            </select>
          </label>

          {saveError && (
            <p role="alert">
              <span className="flight-error-badge">{saveError}</span>
            </p>
          )}

          <button type="submit" disabled={isSaving}>
            {isSaving ? "Saving…" : "Save flight"}
          </button>

          <button type="button" onClick={() => flightDialog.current.close()}>
            Cancel
          </button>
        </form>
      </dialog>

      {deleteError && (
        <p role="alert">
          <span className="flight-error-badge">{deleteError}</span>
        </p>
      )}

      <div className="admin-table-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th scope="col">Flight Number</th>
              <th scope="col">From</th>
              <th scope="col">To</th>
              <th scope="col">Status</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>

          <tbody>
            {flights.length === 0 ? (
              <tr>
                <td colSpan={5}>No flights to display.</td>
              </tr>
            ) : (
              flights.map((flight) => (
                <tr key={flight.id}>
                  <td>{flight.flightNumber}</td>
                  <td>{flight.originAirport?.name ?? "-"}</td>
                  <td>{flight.destinationAirport?.name ?? "-"}</td>
                  <td>{flight.status?.replaceAll("_", " ") ?? "-"}</td>
                  <td>
                    <button
                      type="button"
                      onClick={() => openFlightDialog(flight)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteFlight(flight)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default FlightsAdmin;
