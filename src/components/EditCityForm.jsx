import { useState } from "react";

function EditCityForm({ city, onSaved, onCancel }) {
  const [name, setName] = useState(city.name);
  const [province, setProvince] = useState(city.province);
  const [population, setPopulation] = useState(city.population);
  const [saveError, setSaveError] = useState("");

  async function handleSave(event) {
    event.preventDefault();
    setSaveError("");

    try {
      const response = await fetch(`/api/cities/${city.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          province,
          population: Number(population),
        }),
      });

      if (!response.ok) {
        throw new Error("Could not update the city.");
      }

      const updatedCity = await response.json();
      onSaved(updatedCity);
    } catch {
      setSaveError("Could not update the city.");
    }
  }

  return (
    <form onSubmit={handleSave}>
      <h2>Edit City</h2>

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

      <button type="submit">Save Changes</button>
      <button type="button" onClick={onCancel}>
        Cancel
      </button>

      {saveError && <p role="alert">{saveError}</p>}
    </form>
  );
}

export default EditCityForm;
