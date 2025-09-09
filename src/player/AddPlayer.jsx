import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddPlayer() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [rating, setRating] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const newPlayer = {
      id: crypto.randomUUID?.() ?? String(Date.now()),
      firstName,
      lastName,
      rating: rating ? parseInt(rating, 10) : null,
      matches: [],
    };

    const saved = JSON.parse(localStorage.getItem("players") || "[]");
    const updated = [...saved, newPlayer];
    localStorage.setItem("players", JSON.stringify(updated));

    navigate("/players"); // go back to player list
  };

  return (
    <div>
      <h2>Add New Player</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        <input
          type="text"
          placeholder="First name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Last name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Rating"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        />
        <button type="submit">✅ Save Player</button>
      </form>

      <button onClick={() => navigate("/players")} style={{ marginTop: "10px" }}>
        ⬅ Back to Players
      </button>
    </div>
  );
}
