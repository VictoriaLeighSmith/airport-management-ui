import { useState } from "react";

function EditAircraftForm({ aircraft, airlines, onSaved, onCancel }) {
  const [type, setType] = useState(aircraft.type);
  const [airlineId, setAirlineId] = useState(aircraft.airline?.id ?? "");
  const [numberOfPassengers, setNumberOfPassengers] = useState(
    aircraft.numberOfPassengers,
  );
  const [saveError, setSaveError] = useState("");

  async function handleSave(event) {
    event.preventDefault();
    setSaveError("");

    try {
      const response = await fetch(`/api/aircraft/${aircraft.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          airline: { id: Number(airlineId) },
          numberOfPassengers: Number(numberOfPassengers),
        }),
      });

      if (!response.ok) throw new Error("Could not update the aircraft.");

      const updatedAircraft = await response.json();
      onSaved(updatedAircraft);
    } catch {
      setSaveError("Could not update the aircraft.");
    }
  }

  return (
    <form onSubmit={handleSave}>
      <h2>Edit Aircraft</h2>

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

      <button type="submit">Save Changes</button>
      <button type="button" onClick={onCancel}>
        Cancel
      </button>
      {saveError && <p role="alert">{saveError}</p>}
    </form>
  );
}

export default EditAircraftForm;
