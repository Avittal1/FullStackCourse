import { useEffect, useRef, useState } from "react";

export default function TimerComparisonTask() {
  const [stateSeconds, setStateSeconds] = useState(0);
  const [stateIntervalId, setStateIntervalId] = useState(null);

  const [refSeconds, setRefSeconds] = useState(0);
  const intervalIdRef = useRef(null);

  function startStateTimer() {
    if (stateIntervalId !== null) return;
    const id = setInterval(() => {
      setStateSeconds((prev) => prev + 1);
    }, 1000);
    setStateIntervalId(id);
  }

  function stopStateTimer() {
    if (stateIntervalId !== null) {
      clearInterval(stateIntervalId);
      setStateIntervalId(null);
    }
  }

  function startRefTimer() {
    if (intervalIdRef.current !== null) return;
    intervalIdRef.current = setInterval(() => {
      setRefSeconds((prev) => prev + 1);
    }, 1000);
  }

  function stopRefTimer() {
    if (intervalIdRef.current !== null) {
      clearInterval(intervalIdRef.current);
      intervalIdRef.current = null;
    }
  }

  useEffect(() => {
    return () => {
      if (stateIntervalId !== null) clearInterval(stateIntervalId);
      if (intervalIdRef.current !== null) clearInterval(intervalIdRef.current);
    };
  }, [stateIntervalId]);

  return (
    <section className="task-card">
      <h2>Timer: useState vs useRef</h2>

      <div className="task-block">
        <h3>Part 1 – Using State (interval ID in state)</h3>
        <p className="output-text">Seconds: {stateSeconds}</p>
        <div className="inline-row">
          <button type="button" onClick={startStateTimer} className="btn">
            Start
          </button>
          <button
            type="button"
            onClick={stopStateTimer}
            className="btn btn-secondary"
          >
            Stop
          </button>
        </div>
      </div>

      <div className="task-block">
        <h3>Part 2 – Using Ref (interval ID in ref)</h3>
        <p className="output-text">Seconds: {refSeconds}</p>
        <div className="inline-row">
          <button type="button" onClick={startRefTimer} className="btn">
            Start
          </button>
          <button
            type="button"
            onClick={stopRefTimer}
            className="btn btn-secondary"
          >
            Stop
          </button>
        </div>
      </div>
    </section>
  );
}