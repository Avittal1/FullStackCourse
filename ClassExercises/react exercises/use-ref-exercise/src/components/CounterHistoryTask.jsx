import { useEffect, useRef, useState } from "react";

export default function CounterHistoryTask() {
  const [count, setCount] = useState(0);
  const prevCountRef = useRef(0);

  useEffect(() => {
    prevCountRef.current = count;
  }, [count]);

  function handleIncrement() {
    setCount((prev) => prev + 1);
  }

  function handleDecrement() {
    setCount((prev) => prev - 1);
  }

  return (
    <section className="task-card">
      <h2>Counter History (Previous Value in Ref)</h2>
      <p className="output-text">
        Current: {count} (Previous: {prevCountRef.current})
      </p>
      <div className="inline-row">
        <button type="button" onClick={handleIncrement} className="btn">
          +1
        </button>
        <button
          type="button"
          onClick={handleDecrement}
          className="btn btn-secondary"
        >
          -1
        </button>
      </div>
    </section>
  );
}