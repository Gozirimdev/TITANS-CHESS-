import React, { useMemo } from "react";

/**
 * Minimal stats component.
 * If you have real matches, pass them as:
 * matches: Array<{ whiteId, blackId, result: "WhiteWon"|"BlackWon"|"Draw"|"Aborted" }>
 */
export default function PlayerStats({ playerId, matches = [] }) {
  const { wins, losses, draws } = useMemo(() => {
    let w = 0, l = 0, d = 0;
    for (const m of matches) {
      const isWhite = m.whiteId === playerId;
      const isBlack = m.blackId === playerId;
      if (!isWhite && !isBlack) continue;

      switch (m.result) {
        case "WhiteWon":
          if (isWhite) w++; if (isBlack) l++; break;
        case "BlackWon":
          if (isBlack) w++; if (isWhite) l++; break;
        case "Draw":
          d++; break;
        default:
          // Aborted/NotSet → ignore
          break;
      }
    }
    return { wins: w, losses: l, draws: d };
  }, [matches, playerId]);

  const total = wins + losses + draws;
  const pct = (a, b) => (b === 0 ? "0%" : (a / b).toLocaleString(undefined, { style: "percent", maximumFractionDigits: 0 }));

  return (
    <div>
      <table style={{ margin: 0 }}>
        <thead>
          <tr>
            <th>Stat</th>
            <th>Count</th>
            <th>Ratio</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Won</th>
            <td className="table__number">{wins}</td>
            <td className="table__number">{pct(wins, total)}</td>
          </tr>
          <tr>
            <th scope="row">Lost</th>
            <td className="table__number">{losses}</td>
            <td className="table__number">{pct(losses, total)}</td>
          </tr>
          <tr>
            <th scope="row">Drew</th>
            <td className="table__number">{draws}</td>
            <td className="table__number">{pct(draws, total)}</td>
          </tr>
        </tbody>
      </table>
      <p className="caption-20">
        These statistics are generated from current match data. Totals may differ from
        “matches played”.
      </p>
    </div>
  );
}
