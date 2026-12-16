import { useState, useEffect, useRef } from "react";

function AircraftAdmin() {
  const [aircraft, setAircraft] = useState([]);
  const [type, setType] = useState("");
  const [airlines, setAirlines] = useState([]);
  const [airlineId, setAirlineId] = useState("");
  const [numberOfPassengers, setNumberOfPassengers] = useState("");
  const [saveError, setSaveError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [editingAircraftId, setEditingAircraftId] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const aircraftDialog = useRef(null);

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

  function openAircraftDialog(plane = null) {
    if (isSaving) return;

    setEditingAircraftId(plane?.id ?? null);
    setType(plane?.type ?? "");
    setAirlineId(String(plane?.airline?.id ?? ""));
    setNumberOfPassengers(String(plane?.numberOfPassengers ?? ""));
    setSaveError("");

    aircraftDialog.current.showModal();
  }

  async function handleSaveAircraft(event) {
    event.preventDefault();
    if (isSaving) return;

    setSaveError("");
    setIsSaving(true);

    const isEditing = editingAircraftId !== null;
    const url = isEditing
      ? `/api/aircraft/${editingAircraftId}`
      : "/api/aircraft";

    try {
      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          airline: { id: Number(airlineId) },
          numberOfPassengers: Number(numberOfPassengers),
        }),
      });

      if (!response.ok) {
        throw new Error("Could not save aircraft.");
      }

      const savedAircraft = await response.json();

      setAircraft((currentAircraft) =>
        isEditing
          ? currentAircraft.map((plane) =>
              plane.id === editingAircraftId ? savedAircraft : plane,
            )
          : [...currentAircraft, savedAircraft],
      );

      aircraftDialog.current?.close();
    } catch {
      setSaveError("Could not save aircraft.");
    } finally {
      setIsSaving(false);
    }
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

  return (
    <section aria-label="Aircraft">
      <button
        type="button"
        className="admin-add-button"
        onClick={() => openAircraftDialog()}
      >
        Add Aircraft
      </button>

      <dialog ref={aircraftDialog} aria-labelledby="aircraft-dialog-title">
        <h2 id="aircraft-dialog-title">
          {editingAircraftId === null ? "Add Aircraft" : "Edit Aircraft"}
        </h2>

        <form onSubmit={handleSaveAircraft}>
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
              type="number"
              min="0"
              value={numberOfPassengers}
              onChange={(event) => setNumberOfPassengers(event.target.value)}
              required
            />
          </label>

          {saveError && (
            <p role="alert">
              <span className="flight-error-badge">{saveError}</span>
            </p>
          )}

          <button type="submit" disabled={isSaving}>
            {isSaving ? "Saving…" : "Save Aircraft"}
          </button>

          <button type="button" onClick={() => aircraftDialog.current.close()}>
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
                      onClick={() => openAircraftDialog(plane)}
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
