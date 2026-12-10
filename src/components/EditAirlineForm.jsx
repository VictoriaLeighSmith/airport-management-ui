import { useState } from "react";

function EditAirlineForm({ airline, onSaved, onCancel }) {
  const [name, setName] = useState(airline.name);
  const [airlineCode, setAirlineCode] = useState(airline.airlineCode);
  const [saveError, setSaveError] = useState("");

  async function handleSave(event) {
    event.preventDefault();
    setSaveError("");

    try {
      const response = await fetch(`/api/airlines/${airline.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, airlineCode }),
      });

      if (!response.ok) throw new Error("Could not update the airline.");

      const updatedAirline = await response.json();
      onSaved(updatedAirline);
    } catch {
      setSaveError("Could not update the airline.");
    }
  }

  return (
    <form onSubmit={handleSave}>
      <h2>Edit Airline</h2>

      <label>
        Airline Name
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />
      </label>

      <label>
        Airline Code
        <input
          value={airlineCode}
          onChange={(event) => setAirlineCode(event.target.value)}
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

export default EditAirlineForm;
