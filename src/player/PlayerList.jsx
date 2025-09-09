// src/player/PlayerList.jsx
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function PlayerList() {
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("players") || "[]");
    setPlayers(saved);
  }, []);

  const handleDeletePlayer = (id) => {
    if (!window.confirm("Are you sure you want to delete this player?")) return;
    const updated = players.filter((p) => p.id !== id);
    setPlayers(updated);
    localStorage.setItem("players", JSON.stringify(updated));
  };

  return (
    <div>
      <h2>Player roster</h2>

      {/* 👇 Now navigates to the AddPlayer page */}
      <Link to="/players/new">
        <button>➕ Add a new player</button>
      </Link>

      {players.length === 0 ? (
        <p>No players yet</p>
      ) : (
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>First name</th>
              <th>Last name</th>
              <th>Rating</th>
              <th>Matches</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {players.map((p) => (
              <tr key={p.id}>
                <td>
                  <Link to={`/players/${p.id}`}>{p.firstName}</Link>
                </td>
                <td>{p.lastName}</td>
                <td>{p.rating ?? "-"}</td>
                <td>{p.matches?.length ?? 0}</td>
                <td>
                  <button
                    onClick={() => handleDeletePlayer(p.id)}
                    style={{
                      color: "white",
                      background: "red",
                      border: "none",
                      padding: "5px 10px",
                      cursor: "pointer",
                    }}
                  >
                    🗑 Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
