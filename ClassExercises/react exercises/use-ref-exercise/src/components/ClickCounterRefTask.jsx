import { useRef, useState } from "react";

export default function ClickCounterRefTask() {
  const clicksRef = useRef(0);
  const [displayedClicks, setDisplayedClicks] = useState(0);

  function handleClickCount() {
    clicksRef.current += 1;
  }

  function handleShowClicks() {
    setDisplayedClicks(clicksRef.current);
  }

  return (
    <section className="task-card">
      <h2>Exercise 3: Count Clicks Without Re-render</h2>
      <div className="inline-row">
        <button type="button" onClick={handleClickCount} className="btn">
          Click Me
        </button>
        <button
          type="button"
          onClick={handleShowClicks}
          className="btn btn-secondary"
        >
          Show Clicks
        </button>
      </div>
      <p className="output-text">Displayed Clicks: {displayedClicks}</p>
    </section>
  );
}