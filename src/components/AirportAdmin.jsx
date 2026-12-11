import { useState, useEffect } from "react";
import EditAirportForm from "./EditAirportForm";

function AirportAdmin() {
  const [airports, setAirports] = useState([]);
  const [cities, setCities] = useState([]);
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [cityId, setCityId] = useState("");
  const [saveError, setSaveError] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [airportToEdit, setAirportToEdit] = useState(null);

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

  async function handleAddAirport(event) {
    event.preventDefault();
    setSaveError("");

    try {
      const response = await fetch("/api/airports", {
        method: "POST",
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
      setAirports((currentAirports) => [...currentAirports, savedAirport]);

      closeAddForm();
    } catch (error) {
      setSaveError(error.message);
    }
  }

  function handleAirportUpdated(updatedAirport) {
    setAirports((currentAirports) =>
      currentAirports.map((airport) =>
        airport.id === updatedAirport.id ? updatedAirport : airport,
      ),
    );
    setAirportToEdit(null);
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

  function closeAddForm() {
    setShowAddForm(false);
    setName("");
    setCode("");
    setCityId("");
    setSaveError("");
  }

  return (
    <section>
      <h2>Airports</h2>

      {showAddForm ? (
        <form onSubmit={handleAddAirport}>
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

          <button type="submit">Save Airport</button>
          <button type="button" onClick={closeAddForm}>
            Cancel
          </button>

          {saveError && <p role="alert">{saveError}</p>}
        </form>
      ) : (
        <button type="button" onClick={() => setShowAddForm(true)}>
          Add Airport
        </button>
      )}

      {deleteError && <p role="alert">{deleteError}</p>}

      {airportToEdit && (
        <EditAirportForm
          key={airportToEdit.id}
          airport={airportToEdit}
          cities={cities}
          onSaved={handleAirportUpdated}
          onCancel={() => setAirportToEdit(null)}
        />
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
                      onClick={() => setAirportToEdit(airport)}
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
