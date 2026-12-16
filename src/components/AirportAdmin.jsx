import { useState, useEffect, useRef } from "react";

function AirportAdmin() {
  const [airports, setAirports] = useState([]);
  const [cities, setCities] = useState([]);
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [cityId, setCityId] = useState("");
  const [saveError, setSaveError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [editingAirportId, setEditingAirportId] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const airportDialog = useRef(null);

  useEffect(() => {
    async function loadAirports() {
      const response = await fetch("/api/airports");
      const airportsFromAPI = await response.json();

      setAirports(airportsFromAPI);
    }

    loadAirports();

    async function loadCities() {
      const response = await fetch("/api/cities");
      const citiesFromAPI = await response.json();

      setCities(citiesFromAPI);
    }

    loadCities();
  }, []);

  function openAirportDialog(airport = null) {
    if (isSaving) return;

    setEditingAirportId(airport?.id ?? null);
    setName(airport?.name ?? "");
    setCode(airport?.code ?? "");
    setCityId(String(airport?.city?.id ?? ""));
    setSaveError("");
    airportDialog.current.showModal();
  }

  async function handleSaveAirport(event) {
    event.preventDefault();
    if (isSaving) return;

    setSaveError("");
    setIsSaving(true);

    const isEditing = editingAirportId !== null;
    const url = isEditing
      ? `/api/airports/${editingAirportId}`
      : "/api/airports";

    try {
      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          code,
          city: { id: Number(cityId) },
        }),
      });

      if (!response.ok) {
        throw new Error("Could not save airport.");
      }

      const savedAirport = await response.json();

      setAirports((currentAirports) =>
        isEditing
          ? currentAirports.map((airport) =>
              airport.id === editingAirportId ? savedAirport : airport,
            )
          : [...currentAirports, savedAirport],
      );

      airportDialog.current?.close();
    } catch {
      setSaveError("Could not save airport.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDeleteAirport(airport) {
    if (!window.confirm(`Delete ${airport.name}?`)) return;

    setDeleteError("");

    try {
      const response = await fetch(`/api/airports/${airport.id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Could not delete airport.");

      setAirports((currentAirports) =>
        currentAirports.filter((current) => current.id !== airport.id),
      );
    } catch {
      setDeleteError(`Could not delete ${airport.name}.`);
    }
  }

  return (
    <section>
      <button
        type="button"
        className="admin-add-button"
        onClick={() => openAirportDialog()}
      >
        Add Airport
      </button>

      <dialog ref={airportDialog} aria-labelledby="airport-dialog-title">
        <h2 id="airport-dialog-title">
          {editingAirportId === null ? "Add Airport" : "Edit Airport"}
        </h2>

        <form onSubmit={handleSaveAirport}>
          <label>
            Airport Name
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </label>

          <label>
            Airport Code
            <input
              value={code}
              onChange={(event) => setCode(event.target.value)}
              required
            />
          </label>

          <label>
            City
            <select
              value={cityId}
              onChange={(event) => setCityId(event.target.value)}
              required
            >
              <option value="">Select a city</option>
              {cities.map((city) => (
                <option key={city.id} value={city.id}>
                  {city.name}
                </option>
              ))}
            </select>
          </label>

          {saveError && (
            <p role="alert">
              <span className="flight-error-badge">{saveError}</span>
            </p>
          )}

          <button type="submit" disabled={isSaving}>
            {isSaving ? "Saving…" : "Save Airport"}
          </button>

          <button type="button" onClick={() => airportDialog.current.close()}>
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
              <th scope="col">Airport Name</th>
              <th scope="col">Airport Code</th>
              <th scope="col">City</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>

          <tbody>
            {airports.length === 0 ? (
              <tr>
                <td colSpan={4}>No airports to display.</td>
              </tr>
            ) : (
              airports.map((airport) => (
                <tr key={airport.id}>
                  <td>{airport.name}</td>
                  <td>{airport.code}</td>
                  <td>{airport.city?.name ?? "Unassigned"}</td>
                  <td>
                    <button
                      type="button"
                      onClick={() => openAirportDialog(airport)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteAirport(airport)}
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

export default AirportAdmin;
