import React, { useState } from "react";

const log2 = (num) => Math.log(num) / Math.log(2);
const fixNumber = (num) =>
  num < 0 || num === Infinity || num === -Infinity ? 0 : num;

export default function TimeCalculator() {
  const [players, setPlayers] = useState(2);
  const [breakTime, setBreakTime] = useState(5);
  const [totalTime, setTotalTime] = useState(4.0);

  const roundCount = fixNumber(Math.ceil(log2(players)));
  const maxTimeControl = fixNumber(
    Math.ceil(((totalTime * 60) / roundCount - breakTime) / 2)
  );

  return (
    <div className="content-area">
      <h1>Time calculator</h1>
      <p className="caption-30">
        Estimate the time requirements for planning your Swiss-system tournament.
      </p>

      <form>
        <table style={{ margin: 0 }}>
          <tbody>
            <tr>
              <td>
                <label htmlFor="playerCount">Player count</label>
              </td>
              <td>
                <input
                  id="playerCount"
                  type="number"
                  value={players}
                  min={2}
                  onChange={(e) => setPlayers(Math.max(2, parseInt(e.target.value) || 2))}
                  style={{ width: "60px" }}
                />
              </td>
            </tr>

            <tr>
              <td>
                <label htmlFor="breakTime">Breaks between rounds</label>
              </td>
              <td>
                <input
                  id="breakTime"
                  type="number"
                  value={breakTime}
                  step={5}
                  min={0}
                  onChange={(e) =>
                    setBreakTime(Math.max(0, parseInt(e.target.value) || 0))
                  }
                  style={{ width: "60px" }}
                />{" "}
                minutes
              </td>
            </tr>

            <tr>
              <td>
                <label htmlFor="totalTime">Total time available</label>
              </td>
              <td>
                <input
                  id="totalTime"
                  type="number"
                  value={totalTime}
                  step={0.5}
                  min={0.5}
                  onChange={(e) =>
                    setTotalTime(Math.max(0, parseFloat(e.target.value) || 0))
                  }
                  style={{ width: "60px" }}
                />{" "}
                hours
              </td>
            </tr>
          </tbody>
        </table>
      </form>

      <dl>
        <dt className="title-20">Round count</dt>
        <dd>{roundCount}</dd>

        <dt className="title-20">Maximum time control</dt>
        <dd>
          <span className="title-20">{maxTimeControl} minutes</span>
          <br />
          <span className="caption-20">
            = (({totalTime} × 60 ÷ ⌈log₂({players})⌉) - {breakTime}) ÷ 2
          </span>
        </dd>
      </dl>
    </div>
  );
}
