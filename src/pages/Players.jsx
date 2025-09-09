// src/pages/Players.jsx
import React from "react";
import { useParams } from "react-router-dom";

import PlayerList from "../player/PlayerList.jsx";
import PlayerProfile from "../player/PlayerProfile.jsx";

export default function Players() {
  const { id } = useParams();

  return (
    <div className="content-area">
      {!id ? <PlayerList /> : <PlayerProfile playerId={id} />}
    </div>
  );
}
