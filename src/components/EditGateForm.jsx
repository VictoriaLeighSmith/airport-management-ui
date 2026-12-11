import { useState } from "react";

function EditGateForm({ gate, airports, onSaved, onCancel }) {
  const [gateNumber, setGateNumber] = useState(gate.gateNumber);
  const [airportId, setAirportId] = useState(gate.airport?.id ?? "");
  const [saveError, setSaveError] = useState("");

  async function handleSave(event) {
    event.preventDefault();
    setSaveError("");

    try {
      const response = await fetch(`/api/gates/${gate.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          gateNumber,
          airport: { id: Number(airportId) },
        }),
      });

      if (!response.ok) {
        throw new Error("Could not update the gate.");
      }

      const updatedGate = await response.json();
      onSaved(updatedGate);
    } catch {
      setSaveError("Could not update the gate.");
    }
  }

  return (
    <form onSubmit={handleSave}>
      <h2>Edit Gate</h2>

      <label>
        Gate Number
        <input
          value={gateNumber}
          onChange={(event) => setGateNumber(event.target.value)}
          required
        />
      </label>

      <label>
        Airport
        <select
          value={airportId}
          onChange={(event) => setAirportId(event.target.value)}
          required
        >
          <option value="">Select an airport</option>
          {airports.map((airport) => (
            <option key={airport.id} value={airport.id}>
              {airport.name} ({airport.code})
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

export default EditGateForm;
