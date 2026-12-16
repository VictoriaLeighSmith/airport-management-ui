import { useState, useEffect, useRef } from "react";

function AirlineAdmin() {
  const [airlines, setAirlines] = useState([]);
  const [name, setName] = useState("");
  const [airlineCode, setAirlineCode] = useState("");
  const [saveError, setSaveError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [editingAirlineId, setEditingAirlineId] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const airlineDialog = useRef(null);

  useEffect(() => {
    async function loadAirlines() {
      const response = await fetch("/api/airlines");
      const airlinesFromApi = await response.json();

      setAirlines(airlinesFromApi);
    }

    loadAirlines();
  }, []);

  function openAirlineDialog(airline = null) {
    if (isSaving) return;

    setEditingAirlineId(airline?.id ?? null);
    setName(airline?.name ?? "");
    setAirlineCode(airline?.airlineCode ?? "");
    setSaveError("");

    airlineDialog.current.showModal();
  }

  async function handleSaveAirline(event) {
    event.preventDefault();

    if (isSaving) return;

    setSaveError("");
    setIsSaving(true);

    const isEditing = editingAirlineId !== null;
    const url = isEditing
      ? `/api/airlines/${editingAirlineId}`
      : "/api/airlines";

    try {
      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, airlineCode }),
      });

      if (!response.ok) {
        throw new Error("Could not save airline.");
      }

      const savedAirline = await response.json();

      setAirlines((currentAirlines) =>
        isEditing
          ? currentAirlines.map((airline) =>
              airline.id === editingAirlineId ? savedAirline : airline,
            )
          : [...currentAirlines, savedAirline],
      );

      airlineDialog.current?.close();
    } catch {
      setSaveError("Could not save airline.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDeleteAirline(airline) {
    if (!window.confirm(`Delete ${airline.name}?`)) return;

    setDeleteError("");

    try {
      const response = await fetch(`/api/airlines/${airline.id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Could not delete airline.");

      setAirlines((currentAirlines) =>
        currentAirlines.filter((current) => current.id !== airline.id),
      );
    } catch {
      setDeleteError(`Could not delete ${airline.name}.`);
    }
  }

  return (
    <section aria-label="Airlines">
      <button
        type="button"
        className="admin-add-button"
        onClick={() => openAirlineDialog()}
      >
        Add Airline
      </button>

      <dialog ref={airlineDialog} aria-labelledby="airline-dialog-title">
        <h2 id="airline-dialog-title">
          {editingAirlineId === null ? "Add Airline" : "Edit Airline"}
        </h2>

        <form onSubmit={handleSaveAirline}>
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

          {saveError && (
            <p role="alert">
              <span className="flight-error-badge">{saveError}</span>
            </p>
          )}

          <button type="submit" disabled={isSaving}>
            {isSaving ? "Saving…" : "Save Airline"}
          </button>

          <button type="button" onClick={() => airlineDialog.current.close()}>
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
              <th scope="col">Airline Name</th>
              <th scope="col">Airline Code</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>

          <tbody>
            {airlines.length === 0 ? (
              <tr>
                <td colSpan={3}>No airlines to display.</td>
              </tr>
            ) : (
              airlines.map((airline) => (
                <tr key={airline.id}>
                  <td>{airline.name}</td>
                  <td>{airline.airlineCode}</td>
                  <td>
                    <button
                      type="button"
                      onClick={() => openAirlineDialog(airline)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteAirline(airline)}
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

export default AirlineAdmin;
