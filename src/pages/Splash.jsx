import React from "react";
import { Link } from "react-router-dom";

export default function Splash() {
  const loadDemoData = () => {
    alert("Demo data loaded!");
  };

  return (
    <div className="pages__container">
      <aside className="pages__hint">
        <ol>
          <li>
            <button className="button-primary" onClick={loadDemoData}>
              Click here to load the demo data
            </button>{" "}
            (optional)
          </li>
          <li>⬅ Select a menu item.</li>
          <li>Start creating your tournaments!</li>
        </ol>

        <div className="notification warning">
          <p>
            Coronate does not require an account.
            <br />
            It saves your data locally in your browser.
          </p>
          <p>
            To manage your data, visit the <Link to="/options">Options</Link> page.
          </p>
        </div>
      </aside>
    </div>
  );
}
