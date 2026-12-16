import { useState, useEffect, useRef } from "react";

function GateAdmin() {
  const [gates, setGates] = useState([]);
  const [airports, setAirports] = useState([]);
  const [gateNumber, setGateNumber] = useState("");
  const [airportId, setAirportId] = useState("");
  const [saveError, setSaveError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [editingGateId, setEditingGateId] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const gateDialog = useRef(null);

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

  function openGateDialog(gate = null) {
    if (isSaving) return;

    setEditingGateId(gate?.id ?? null);
    setGateNumber(gate?.gateNumber ?? "");
    setAirportId(String(gate?.airport?.id ?? ""));
    setSaveError("");
    gateDialog.current.showModal();
  }

  async function handleSaveGate(event) {
    event.preventDefault();
    if (isSaving) return;

    setSaveError("");
    setIsSaving(true);

    const isEditing = editingGateId !== null;
    const url = isEditing ? `/api/gates/${editingGateId}` : "/api/gates";

    try {
      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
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

      setGates((currentGates) =>
        isEditing
          ? currentGates.map((gate) =>
              gate.id === editingGateId ? savedGate : gate,
            )
          : [...currentGates, savedGate],
      );

      gateDialog.current?.close();
    } catch {
      setSaveError("Could not save gate.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDeleteGate(gate) {
    if (!window.confirm(`Delete gate ${gate.gateNumber}?`)) return;

    setDeleteError("");

    try {
      const response = await fetch(`/api/gates/${gate.id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Could not delete gate.");
      }

      setGates((currentGates) =>
        currentGates.filter((current) => current.id !== gate.id),
      );
    } catch {
      setDeleteError(`Could not delete gate ${gate.gateNumber}.`);
    }
  }

  return (
    <section>
      <button
        type="button"
        className="admin-add-button"
        onClick={() => openGateDialog()}
      >
        Add Gate
      </button>

      <dialog ref={gateDialog} aria-labelledby="gate-dialog-title">
        <h2 id="gate-dialog-title">
          {editingGateId === null ? "Add Gate" : "Edit Gate"}
        </h2>

        <form onSubmit={handleSaveGate}>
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

          {saveError && (
            <p role="alert">
              <span className="flight-error-badge">{saveError}</span>
            </p>
          )}

          <button type="submit" disabled={isSaving}>
            {isSaving ? "Saving…" : "Save Gate"}
          </button>

          <button type="button" onClick={() => gateDialog.current.close()}>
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
                    <button type="button" onClick={() => openGateDialog(gate)}>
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
