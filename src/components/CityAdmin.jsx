import { useState, useEffect } from "react";
import EditCityForm from "./EditCityForm";

function CityAdmin() {
  const [cities, setCities] = useState([]);
  const [name, setName] = useState("");
  const [province, setProvince] = useState("");
  const [population, setPopulation] = useState("");
  const [saveError, setSaveError] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [cityToEdit, setCityToEdit] = useState(null);

  useEffect(() => {
    async function loadCities() {
      const response = await fetch("/api/cities");
      const citiesFromAPI = await response.json();

      setCities(citiesFromAPI);
    }

    loadCities();
  }, []);

  async function handleAddCity(event) {
    event.preventDefault();
    setSaveError("");

    try {
      const response = await fetch("/api/cities", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          province,
          population: Number(population),
        }),
      });

      if (!response.ok) {
        throw new Error("Could not save city.");
      }

      const savedCity = await response.json();
      setCities((currentCities) => [...currentCities, savedCity]);

      closeAddForm();
    } catch (error) {
      setSaveError(error.message);
    }
  }

  function handleCityUpdated(updatedCity) {
    setCities((currentCities) =>
      currentCities.map((city) =>
        city.id === updatedCity.id ? updatedCity : city,
      ),
    );
    setCityToEdit(null);
  }

  async function handleDeleteCity(city) {
    if (!window.confirm(`Delete ${city.name}?`)) return;

    setDeleteError("");

    try {
      const response = await fetch(`/api/cities/${city.id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Could not delete city.");

      setCities((currentCities) =>
        currentCities.filter((current) => current.id !== city.id),
      );
    } catch {
      setDeleteError(`Could not delete ${city.name}.`);
    }
  }

  function closeAddForm() {
    setShowAddForm(false);
    setName("");
    setProvince("");
    setPopulation("");
    setSaveError("");
  }

  return (
    <section>
      <h2>Cities</h2>

      {showAddForm ? (
        <form onSubmit={handleAddCity}>
          <label>
            City Name
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </label>

          <label>
            Province
            <input
              value={province}
              onChange={(event) => setProvince(event.target.value)}
              required
            />
          </label>

          <label>
            Population
            <input
              type="number"
              min="0"
              value={population}
              onChange={(event) => setPopulation(event.target.value)}
              required
            />
          </label>

          <button type="submit">Save City</button>
          <button type="button" onClick={closeAddForm}>
            Cancel
          </button>

          {saveError && <p role="alert">{saveError}</p>}
        </form>
      ) : (
        <button type="button" onClick={() => setShowAddForm(true)}>
          Add City
        </button>
      )}

      {deleteError && <p role="alert">{deleteError}</p>}

      {cityToEdit && (
        <EditCityForm
          key={cityToEdit.id}
          city={cityToEdit}
          onSaved={handleCityUpdated}
          onCancel={() => setCityToEdit(null)}
        />
      )}

      <div className="admin-table-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th scope="col">City Name</th>
              <th scope="col">Province</th>
              <th scope="col">Population</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>

          <tbody>
            {cities.length === 0 ? (
              <tr>
                <td colSpan={4}>No cities to display.</td>
              </tr>
            ) : (
              cities.map((city) => (
                <tr key={city.id}>
                  <td>{city.name}</td>
                  <td>{city.province}</td>
                  <td>{city.population}</td>
                  <td>
                    <button type="button" onClick={() => setCityToEdit(city)}>
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteCity(city)}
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

export default CityAdmin;
