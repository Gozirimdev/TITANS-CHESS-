// src/player/NewPlayerForm.jsx
import React, { useState } from "react";

export default function NewPlayerForm({ onAdd }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [rating, setRating] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const newPlayer = {
      id: crypto.randomUUID?.() ?? String(Date.now()),
      firstName,
      lastName,
      rating: rating ? parseInt(rating, 10) : null,
      matches: [],
    };
    onAdd(newPlayer);

    setFirstName("");
    setLastName("");
    setRating("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "1rem" }}>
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
      <button type="submit">Save</button>
    </form>
  );
}
