// src/pages/Options.jsx
import React, { useState, useEffect, useMemo } from "react";
import { saveAs } from "file-saver"; // for local backup
import { RoutesMap } from "../router.jsx";

export default function Options() {
  const [players, setPlayers] = useState({});
  const [tournaments, setTournaments] = useState({});
  const [config, setConfig] = useState({
    byeValue: "Full", // Full | Half | Zero
    whiteAlias: "",
    blackAlias: "",
    lastBackup: null,
  });
  const [text, setText] = useState("");

  // This would usually come from context or props
  useEffect(() => {
    document.title = "Options";
    return () => {
      document.title = "";
    };
  }, []);

  const exportData = useMemo(
    () => ({
      config,
      players,
      tournaments,
    }),
    [config, players, tournaments]
  );

  // Keep JSON text in sync
  useEffect(() => {
    const json = JSON.stringify(exportData, null, 2);
    setText(json);
  }, [exportData]);

  const handleByeChange = (val) => {
    setConfig((prev) => ({ ...prev, byeValue: val }));
  };

  const handleAliasChange = (field, value) => {
    setConfig((prev) => ({ ...prev, [field]: value }));
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: "application/json;charset=utf-8",
    });
    const date = new Date().toISOString().split("T")[0];
    saveAs(blob, `coronate-${date}.json`);
    setConfig((prev) => ({ ...prev, lastBackup: new Date() }));
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        setConfig(data.config || {});
        setPlayers(data.players || {});
        setTournaments(data.tournaments || {});
        alert("Data loaded successfully.");
      } catch (err) {
        console.error(err);
        alert("Invalid JSON file.");
      }
    };
    reader.readAsText(file);
  };

  const handleTextSubmit = (e) => {
    e.preventDefault();
    try {
      const data = JSON.parse(text);
      setConfig(data.config || {});
      setPlayers(data.players || {});
      setTournaments(data.tournaments || {});
      alert("Data loaded from text.");
    } catch (err) {
      console.error(err);
      alert("Invalid JSON text.");
    }
  };

  return (
    <div className="content-area">
      <h2>Bye settings</h2>
      <p className="caption-30">
        Select the default score given to a player who takes a bye.
      </p>
      <div style={{ display: "flex", gap: "16px" }}>
        <label>
          Full (1)
          <input
            type="radio"
            checked={config.byeValue === "Full"}
            onChange={() => handleByeChange("Full")}
          />
        </label>
        <label>
          Half (½)
          <input
            type="radio"
            checked={config.byeValue === "Half"}
            onChange={() => handleByeChange("Half")}
          />
        </label>
        <label>
          None (0)
          <input
            type="radio"
            checked={config.byeValue === "Zero"}
            onChange={() => handleByeChange("Zero")}
          />
        </label>
      </div>

      <h2>Player labels</h2>
      <label>
        Player 1:{" "}
        <input
          type="text"
          placeholder="White"
          value={config.whiteAlias}
          onChange={(e) => handleAliasChange("whiteAlias", e.target.value)}
        />
      </label>
      <br />
      <label>
        Player 2:{" "}
        <input
          type="text"
          placeholder="Black"
          value={config.blackAlias}
          onChange={(e) => handleAliasChange("blackAlias", e.target.value)}
        />
      </label>

      <h2>Manage data</h2>
      <p className="caption-20">
        Last export: {config.lastBackup ? config.lastBackup.toString() : "Never"}
      </p>

      <button onClick={handleExport}>Export data to a file</button>
      <br />
      <label htmlFor="file">Load data from a file: </label>
      <input id="file" type="file" onChange={handleImport} />

      <h3>Advanced: manually edit data</h3>
      <form onSubmit={handleTextSubmit}>
        <textarea
          rows={20}
          cols={50}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <br />
        <input type="submit" value="Load" />
      </form>
    </div>
  );
}
