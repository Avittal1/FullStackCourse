import ClearInputTasks from "./components/ClearInputTasks";
import ChildRefTask from "./components/ChildRefTask";
import CounterHistoryTask from "./components/CounterHistoryTask";
import TimerComparisonTask from "./components/TimerComparisonTask";
import ClickCounterRefTask from "./components/ClickCounterRefTask";
import "./App.css";

export default function App() {
  return (
    <main className="page-shell">
      <h1 className="page-title">useRef Exercises</h1>
      <div className="tasks-grid">
        <ClearInputTasks />
        <ChildRefTask />
        <CounterHistoryTask />
        <TimerComparisonTask />
        <ClickCounterRefTask />
      </div>
    </main>
  );
}