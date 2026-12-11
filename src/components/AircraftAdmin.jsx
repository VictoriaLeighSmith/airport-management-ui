import { useState, useEffect } from "react";
import EditAircraftForm from "./EditAircraftForm";

function AircraftAdmin() {
  const [aircraft, setAircraft] = useState([]);
  const [type, setType] = useState("");
  const [airlines, setAirlines] = useState([]);
  const [airlineId, setAirlineId] = useState("");
  const [numberOfPassengers, setNumberOfPassengers] = useState("");
  const [saveError, setSaveError] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [aircraftToEdit, setAircraftToEdit] = useState(null);

  useEffect(() => {
    async function loadAircraft() {
      const response = await fetch("/api/aircraft");
      const aircraftFromAPI = await response.json();

      setAircraft(aircraftFromAPI);
    }

    loadAircraft();

    async function loadAirlines() {
      const response = await fetch("/api/airlines");
      const airlinesFromAPI = await response.json();
      setAirlines(airlinesFromAPI);
    }

    loadAirlines();
  }, []);

  async function handleAddAircraft(event) {
    event.preventDefault();
    setSaveError("");

    try {
      const response = await fetch("/api/aircraft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          airline: { id: Number(airlineId) },
          numberOfPassengers: Number(numberOfPassengers),
        }),
      });

      if (!response.ok) {
        throw new Error(`Could not save aircraft.`);
      }

      const savedAircraft = await response.json();
      setAircraft((currentAircraft) => [...currentAircraft, savedAircraft]);

      closeAddForm();
    } catch (error) {
      setSaveError(error.message);
    }
  }

  function handleAircraftUpdated(updatedAircraft) {
    setAircraft((currentAircraft) =>
      currentAircraft.map((plane) =>
        plane.id === updatedAircraft.id ? updatedAircraft : plane,
      ),
    );
    setAircraftToEdit(null);
  }

  async function handleDeleteAircraft(aircraft) {
    if (!window.confirm(`Delete ${aircraft.type}?`)) return;

    setDeleteError("");

    try {
      const response = await fetch(`/api/aircraft/${aircraft.id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Could not delete aircraft.");

      setAircraft((currentAircraft) =>
        currentAircraft.filter((current) => current.id !== aircraft.id),
      );
    } catch {
      setDeleteError(`Could not delete ${aircraft.type}.`);
    }
  }

  function closeAddForm() {
    setShowAddForm(false);
    setType("");
    setAirlineId("");
    setNumberOfPassengers("");
    setSaveError("");
  }

  return (
    <section aria-label="Aircraft">
      {showAddForm ? (
        <form onSubmit={handleAddAircraft}>
          <label>
            Aircraft Type
            <input
              value={type}
              onChange={(event) => setType(event.target.value)}
              required
            />
          </label>

          <label>
            Airline
            <select
              value={airlineId}
              onChange={(event) => setAirlineId(event.target.value)}
              required
            >
              <option value="">Select an airline</option>
              {airlines.map((airline) => (
                <option key={airline.id} value={airline.id}>
                  {airline.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Number of Passengers
            <input
              value={numberOfPassengers}
              onChange={(event) => setNumberOfPassengers(event.target.value)}
              required
            />
          </label>

          <button type="submit">Save Aircraft</button>
          <button type="button" onClick={closeAddForm}>
            Cancel
          </button>
          {saveError && <p role="alert">{saveError}</p>}
        </form>
      ) : (
        <button
          type="button"
          className="admin-add-button"
          onClick={() => setShowAddForm(true)}
        >
          Add Aircraft
        </button>
      )}

      {deleteError && <p role="alert">{deleteError}</p>}

      {aircraftToEdit && (
        <EditAircraftForm
          key={aircraftToEdit.id}
          aircraft={aircraftToEdit}
          airlines={airlines}
          onSaved={handleAircraftUpdated}
          onCancel={() => setAircraftToEdit(null)}
        />
      )}

      <div className="admin-table-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th scope="col">Aircraft Type</th>
              <th scope="col">Airline</th>
              <th scope="col">Number of Passengers</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>

          <tbody>
            {aircraft.length === 0 ? (
              <tr>
                <td colSpan={4}>No aircraft to display.</td>
              </tr>
            ) : (
              aircraft.map((plane) => (
                <tr key={plane.id}>
                  <td>{plane.type}</td>
                  <td>{plane.airline?.name ?? "Unassigned"}</td>
                  <td>{plane.numberOfPassengers}</td>
                  <td>
                    <button
                      type="button"
                      onClick={() => setAircraftToEdit(plane)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteAircraft(plane)}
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
    </section>
  );
}

export default AircraftAdmin;
