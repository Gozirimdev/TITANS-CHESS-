import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// Example Icons (replace with your own or from lucide-react, heroicons, etc.)
const PlusIcon = () => <span>➕</span>;
const HelpIcon = () => <span>❓</span>;
const TrashIcon = () => <span>🗑</span>;

// TournamentList Component
export default function TournamentList({ windowDispatch = () => {} }) {
  // State for tournaments
  const [tournaments, setTournaments] = useState([]);
  const [sorted, setSorted] = useState([]);
  const [sortColumn, setSortColumn] = useState("date");
  const [isDescending, setIsDescending] = useState(true);

  // Dialog states
  const [newTourneyDialog, setNewTourneyDialog] = useState(false);
  const [helpDialog, setHelpDialog] = useState(false);

  // New tournament input
  const [newTourneyName, setNewTourneyName] = useState("");

  // Effect: set window title
  useEffect(() => {
    windowDispatch({ type: "SET_TITLE", payload: "Tournament list" });
    return () => windowDispatch({ type: "SET_TITLE", payload: "" });
  }, [windowDispatch]);

  // Effect: sort tournaments whenever list changes
  useEffect(() => {
    let sortedList = [...tournaments];
    sortedList.sort((a, b) => {
      if (sortColumn === "name") {
        return isDescending
          ? b.name.localeCompare(a.name)
          : a.name.localeCompare(b.name);
      } else if (sortColumn === "date") {
        return isDescending
          ? new Date(b.date) - new Date(a.date)
          : new Date(a.date) - new Date(b.date);
      }
      return 0;
    });
    setSorted(sortedList);
  }, [tournaments, sortColumn, isDescending]);

  // Handlers
  const handleNewTourneySubmit = (e) => {
    e.preventDefault();
    const id = Date.now().toString(); // simple ID (replace with UUID if needed)
    const date = new Date().toISOString().split("T")[0];
    const newTourney = { id, name: newTourneyName, date };
    setTournaments([...tournaments, newTourney]);
    setNewTourneyName("");
    setNewTourneyDialog(false);
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete “${name}”?`)) {
      setTournaments(tournaments.filter((t) => t.id !== id));
    }
  };

  return (
    <div className="content-area">
      {/* Toolbar */}
      <div className="toolbar">
        <button onClick={() => setNewTourneyDialog(true)}>
          <PlusIcon /> Add tournament
        </button>
        <button className="button-ghost" onClick={() => setHelpDialog(true)}>
          <HelpIcon />
          <span className="sr-only">Tournament information</span>
        </button>
      </div>

      {/* Help Dialog */}
      {helpDialog && (
        <div className="dialog-backdrop">
          <div className="dialog">
            <h2>Tournament information</h2>
            <p>This app uses Swiss-style tournaments. Each round pairs players based on their scores.</p>
            <button onClick={() => setHelpDialog(false)}>Close</button>
          </div>
        </div>
      )}

      {/* Tournament Table */}
      {tournaments.length === 0 ? (
        <p>No tournaments are added yet.</p>
      ) : (
        <table>
          <caption>Tournament list</caption>
          <thead>
            <tr>
              <th>
                <button
                  onClick={() => {
                    setSortColumn("name");
                    setIsDescending(!isDescending);
                  }}
                >
                  Name
                </button>
              </th>
              <th>
                <button
                  onClick={() => {
                    setSortColumn("date");
                    setIsDescending(!isDescending);
                  }}
                >
                  Date
                </button>
              </th>
              <th>
                <span className="sr-only">Controls</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.map(({ id, name, date }) => (
              <tr key={id}>
                <td>
                  <Link to={`/tourneys/${id}/players`}>{name}</Link>
                </td>
                <td>{date}</td>
                <td>
                  <button
                    className="danger button-ghost"
                    title={`Delete ${name}`}
                    onClick={() => handleDelete(id, name)}
                  >
                    <TrashIcon />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* New Tournament Dialog */}
      {newTourneyDialog && (
        <div className="dialog-backdrop">
          <div className="dialog">
            <h2>Create new tournament</h2>
            <form onSubmit={handleNewTourneySubmit}>
              <label htmlFor="tourney-name">Name:</label>
              <input
                id="tourney-name"
                name="tourney-name"
                placeholder="tournament name"
                required
                type="text"
                value={newTourneyName}
                onChange={(e) => setNewTourneyName(e.target.value)}
              />
              <div className="dialog-actions">
                <button type="submit" className="button-primary">
                  Create
                </button>
                <button
                  type="button"
                  className="button-micro"
                  onClick={() => setNewTourneyDialog(false)}
                >
                  Close
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
