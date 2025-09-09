// src/player/PlayerProfile.jsx
import React from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function PlayerProfile() {
  const { id } = useParams();
  const navigate = useNavigate();

  // ⚠️ Right now, we don’t have a global player store.
  // For demo purposes, we just show the ID.
  // Later, you can fetch player data from context, storage, or backend.
  return (
    <div className="content-area">
      <h2>Player Profile</h2>
      <p>
        Showing profile for player <strong>{id}</strong>
      </p>

      <button className="button" onClick={() => navigate("/players")}>
        ⬅ Back to Player List
      </button>
    </div>
  );
}
