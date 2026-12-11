import { useState } from "react";

function EditAirportForm({ airport, cities, onSaved, onCancel }) {
  const [name, setName] = useState(airport.name);
  const [code, setCode] = useState(airport.code);
  const [cityId, setCityId] = useState(airport.city?.id ?? "");
  const [saveError, setSaveError] = useState("");

  async function handleSave(event) {
    event.preventDefault();
    setSaveError("");

    try {
      const response = await fetch(`/api/airports/${airport.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          code,
          city: { id: Number(cityId) },
        }),
      });

      if (!response.ok) {
        throw new Error("Could not update the airport.");
      }

      const updatedAirport = await response.json();
      onSaved(updatedAirport);
    } catch {
      setSaveError("Could not update the airport.");
    }
  }

  return (
    <form onSubmit={handleSave}>
      <h2>Edit Airport</h2>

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

      <button type="submit">Save Changes</button>
      <button type="button" onClick={onCancel}>
        Cancel
      </button>

      {saveError && <p role="alert">{saveError}</p>}
    </form>
  );
}

export default EditAirportForm;
