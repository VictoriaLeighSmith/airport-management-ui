import { useState, useEffect, useRef } from "react";

function CityAdmin() {
  const [cities, setCities] = useState([]);
  const [name, setName] = useState("");
  const [province, setProvince] = useState("");
  const [population, setPopulation] = useState("");
  const [saveError, setSaveError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [editingCityId, setEditingCityId] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const cityDialog = useRef(null);

  useEffect(() => {
    async function loadCities() {
      const response = await fetch("/api/cities");
      const citiesFromAPI = await response.json();

      setCities(citiesFromAPI);
    }

    loadCities();
  }, []);

  function openCityDialog(city = null) {
    if (isSaving) return;

    setEditingCityId(city?.id ?? null);
    setName(city?.name ?? "");
    setProvince(city?.province ?? "");
    setPopulation(String(city?.population ?? ""));
    setSaveError("");
    cityDialog.current.showModal();
  }

  async function handleSaveCity(event) {
    event.preventDefault();
    if (isSaving) return;

    setSaveError("");
    setIsSaving(true);

    const isEditing = editingCityId !== null;
    const url = isEditing ? `/api/cities/${editingCityId}` : "/api/cities";

    try {
      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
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

      setCities((currentCities) =>
        isEditing
          ? currentCities.map((city) =>
              city.id === editingCityId ? savedCity : city,
            )
          : [...currentCities, savedCity],
      );

      cityDialog.current?.close();
    } catch {
      setSaveError("Could not save city.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDeleteCity(city) {
    if (!window.confirm(`Delete ${city.name}?`)) return;

    setDeleteError("");

    try {
      const response = await fetch(`/api/cities/${city.id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Could not delete city.");
      }

      setCities((currentCities) =>
        currentCities.filter((current) => current.id !== city.id),
      );
    } catch {
      setDeleteError(`Could not delete ${city.name}.`);
    }
  }

  return (
    <section>
      <button
        type="button"
        className="admin-add-button"
        onClick={() => openCityDialog()}
      >
        Add City
      </button>

      <dialog ref={cityDialog} aria-labelledby="city-dialog-title">
        <h2 id="city-dialog-title">
          {editingCityId === null ? "Add City" : "Edit City"}
        </h2>

        <form onSubmit={handleSaveCity}>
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

          {saveError && (
            <p role="alert">
              <span className="flight-error-badge">{saveError}</span>
            </p>
          )}

          <button type="submit" disabled={isSaving}>
            {isSaving ? "Saving…" : "Save City"}
          </button>

          <button type="button" onClick={() => cityDialog.current.close()}>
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
                  <td>{city.population?.toLocaleString("en-CA") ?? "-"}</td>
                  <td>
                    <button type="button" onClick={() => openCityDialog(city)}>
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
