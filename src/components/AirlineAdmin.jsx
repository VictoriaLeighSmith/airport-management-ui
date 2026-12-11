import { useState, useEffect } from "react";
import EditAirlineForm from "./EditAirlineForm";

function AirlineAdmin() {
  const [airlines, setAirlines] = useState([]);
  const [name, setName] = useState("");
  const [airlineCode, setAirlineCode] = useState("");
  const [saveError, setSaveError] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [airlineToEdit, setAirlineToEdit] = useState(null);

  useEffect(() => {
    async function loadAirlines() {
      const response = await fetch("/api/airlines");
      const airlinesFromAPI = await response.json();

      setAirlines(airlinesFromAPI);
    }

    loadAirlines();
  }, []);

  async function handleAddAirline(event) {
    event.preventDefault();
    setSaveError("");

    try {
      const response = await fetch("/api/airlines", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, airlineCode }),
      });

      if (!response.ok) {
        throw new Error(`Could not save airline.`);
      }

      const savedAirline = await response.json();
      setAirlines((currentAirlines) => [...currentAirlines, savedAirline]);

      closeAddForm();
    } catch (error) {
      setSaveError(error.message);
    }
  }

  function closeAddForm() {
    setShowAddForm(false);
    setName("");
    setAirlineCode("");
    setSaveError("");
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

  function handleAirlineUpdated(updatedAirline) {
    setAirlines((currentAirlines) =>
      currentAirlines.map((airline) =>
        airline.id === updatedAirline.id ? updatedAirline : airline,
      ),
    );
    setAirlineToEdit(null);
  }

  return (
    <section aria-label="Airlines">
      {showAddForm ? (
        <form onSubmit={handleAddAirline}>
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

          <button type="submit">Save Airline</button>
          <button type="button" onClick={closeAddForm}>
            Cancel
          </button>
          {saveError && <p role="alert">{saveError}</p>}
        </form>
      ) : (
        <button
          type="button"
          className="admin-add-button"
          onClick={() => setShowAddForm(true)}
        >
          Add Airline
        </button>
      )}

      {deleteError && <p role="alert">{deleteError}</p>}

      {airlineToEdit && (
        <EditAirlineForm
          key={airlineToEdit.id}
          airline={airlineToEdit}
          onSaved={handleAirlineUpdated}
          onCancel={() => setAirlineToEdit(null)}
        />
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
                      onClick={() => setAirlineToEdit(airline)}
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
