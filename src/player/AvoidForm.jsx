import React, { useMemo, useState } from "react";

export default function AvoidForm({
  playerId,
  players,
  avoidList,          // array of players currently avoided by playerId
  onAdd,              // (otherId) => void
  onRemove,           // (otherId) => void
}) {
  // Build list of candidates not already avoided and not self
  const unavoided = useMemo(() => {
    const avoidedIds = new Set(avoidList.map((p) => p.id));
    return players
      .filter((p) => p.id !== playerId && !avoidedIds.has(p.id))
      .sort((a, b) =>
        `${a.lastName} ${a.firstName}`.localeCompare(`${b.lastName} ${b.firstName}`)
      );
  }, [players, avoidList, playerId]);

  const [selectedId, setSelectedId] = useState(unavoided[0]?.id || "");

  return (
    <>
      {avoidList.length === 0 ? (
        <p>None</p>
      ) : (
        <ul>
          {avoidList
            .slice()
            .sort((a, b) =>
              `${a.lastName} ${a.firstName}`.localeCompare(`${b.lastName} ${b.firstName}`)
            )
            .map((p) => (
              <li key={p.id}>
                {p.firstName} {p.lastName}{" "}
                <button
                  className="danger button-ghost"
                  title={`Remove ${p.firstName} ${p.lastName} from avoid list`}
                  onClick={() => onRemove(p.id)}
                >
                  🗑
                </button>
              </li>
            ))}
        </ul>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (selectedId) onAdd(selectedId);
        }}
      >
        <label htmlFor="avoid-select">Select a new player to avoid.</label>{" "}
        {unavoided.length > 0 ? (
          <>
            <select
              id="avoid-select"
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              onBlur={(e) => setSelectedId(e.target.value)}
            >
              {unavoided.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.firstName} {p.lastName}
                </option>
              ))}
            </select>{" "}
            <input className="button-micro" type="submit" value="Add" />
          </>
        ) : (
          <span>No players are available to avoid.</span>
        )}
      </form>
    </>
  );
}
