import { useState, useEffect } from "react";
import EditGateForm from "./EditGateForm";

function GateAdmin() {
  const [gates, setGates] = useState([]);
  const [airports, setAirports] = useState([]);
  const [gateNumber, setGateNumber] = useState("");
  const [airportId, setAirportId] = useState("");
  const [saveError, setSaveError] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [gateToEdit, setGateToEdit] = useState(null);

  useEffect(() => {
    async function loadGates() {
      const response = await fetch("/api/gates");
      const gatesFromAPI = await response.json();

      setGates(gatesFromAPI);
    }

    loadGates();

    async function loadAirports() {
      const response = await fetch("/api/airports");
      const airportsFromAPI = await response.json();

      setAirports(airportsFromAPI);
    }

    loadAirports();
  }, []);

  async function handleAddGate(event) {
    event.preventDefault();
    setSaveError("");

    try {
      const response = await fetch("/api/gates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          gateNumber,
          airport: { id: Number(airportId) },
        }),
      });

      if (!response.ok) {
        throw new Error("Could not save gate.");
      }

      const savedGate = await response.json();
      setGates((currentGates) => [...currentGates, savedGate]);

      closeAddForm();
    } catch (error) {
      setSaveError(error.message);
    }
  }

  function handleGateUpdated(updatedGate) {
    setGates((currentGates) =>
      currentGates.map((gate) =>
        gate.id === updatedGate.id ? updatedGate : gate,
      ),
    );
    setGateToEdit(null);
  }

  async function handleDeleteGate(gate) {
    if (!window.confirm(`Delete gate ${gate.gateNumber}?`)) return;

    setDeleteError("");

    try {
      const response = await fetch(`/api/gates/${gate.id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Could not delete gate.");

      setGates((currentGates) =>
        currentGates.filter((current) => current.id !== gate.id),
      );
    } catch {
      setDeleteError(`Could not delete gate ${gate.gateNumber}.`);
    }
  }

  function closeAddForm() {
    setShowAddForm(false);
    setGateNumber("");
    setAirportId("");
    setSaveError("");
  }

  return (
    <section>
      <h2>Gates</h2>

      {showAddForm ? (
        <form onSubmit={handleAddGate}>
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

          <button type="submit">Save Gate</button>
          <button type="button" onClick={closeAddForm}>
            Cancel
          </button>

          {saveError && <p role="alert">{saveError}</p>}
        </form>
      ) : (
        <button type="button" onClick={() => setShowAddForm(true)}>
          Add Gate
        </button>
      )}

      {deleteError && <p role="alert">{deleteError}</p>}

      {gateToEdit && (
        <EditGateForm
          key={gateToEdit.id}
          gate={gateToEdit}
          airports={airports}
          onSaved={handleGateUpdated}
          onCancel={() => setGateToEdit(null)}
        />
      )}

      <div className="admin-table-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th scope="col">Gate Number</th>
              <th scope="col">Airport</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>

          <tbody>
            {gates.length === 0 ? (
              <tr>
                <td colSpan={3}>No gates to display.</td>
              </tr>
            ) : (
              gates.map((gate) => (
                <tr key={gate.id}>
                  <td>{gate.gateNumber}</td>
                  <td>{gate.airport?.name ?? "Unassigned"}</td>
                  <td>
                    <button type="button" onClick={() => setGateToEdit(gate)}>
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteGate(gate)}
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

export default GateAdmin;
