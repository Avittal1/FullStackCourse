import { useRef, useState } from "react";
import TextBox from "./TextBox";

export default function ChildRefTask() {
  const textBoxRef = useRef(null);
  const [displayedValue, setDisplayedValue] = useState("");

  function handleShowValue() {
    const value = textBoxRef.current ? textBoxRef.current.value : "";
    setDisplayedValue(value);
  }

  return (
    <section className="task-card">
      <h2>Task 2: Pass Ref to TextBox</h2>
      <div className="inline-row">
        <TextBox inputRef={textBoxRef} placeholder="Write something..." />
        <button type="button" onClick={handleShowValue} className="btn">
          Show Value
        </button>
      </div>
      <p className="output-text">
        Current Value: {displayedValue || "(empty)"}
      </p>
    </section>
  );
}