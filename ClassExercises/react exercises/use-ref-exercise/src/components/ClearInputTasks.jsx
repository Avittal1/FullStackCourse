import { useRef, useState } from "react";

export default function ClearInputTasks() {
  const [stateInput, setStateInput] = useState("");

  const refInput = useRef(null);

  function handleClearWithState() {
    setStateInput("");
  }

  function handleClearWithRef() {
    if (refInput.current) {
      refInput.current.value = "";
      refInput.current.focus();
    }
  }

  return (
    <section className="task-card">
      <h2>Task 1: Clear Input (useState vs useRef)</h2>

      <div className="task-block">
        <h3>Using useState</h3>
        <div className="inline-row">
          <input
            type="text"
            value={stateInput}
            onChange={(e) => setStateInput(e.target.value)}
            placeholder="Type text for state..."
            className="text-input"
          />
          <button
            type="button"
            onClick={handleClearWithState}
            className="btn"
          >
            Clear Input
          </button>
        </div>
      </div>

      <div className="task-block">
        <h3>Using useRef</h3>
        <div className="inline-row">
          <input
            ref={refInput}
            type="text"
            placeholder="Type text for ref..."
            className="text-input"
          />
          <button
            type="button"
            onClick={handleClearWithRef}
            className="btn btn-secondary"
          >
            Clear Input
          </button>
        </div>
      </div>
    </section>
  );
}