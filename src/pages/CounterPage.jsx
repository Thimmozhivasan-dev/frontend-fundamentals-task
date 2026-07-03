import { useState } from "react";

export default function CounterPage() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-container">
      <div className="counter-card">
        <h2>Counter App</h2>

        <div className="count-display">
        <h1>{count}</h1>
        </div>

        <div className="button-group">
          <button className="btn increment" onClick={() => setCount(count + 1)}>
            Increment
          </button>

          <button
            className="btn decrement"
            onClick={() => setCount(count > 0 ? count - 1 : 0)}// t
          >
            Decrement
          </button>

          <button className="btn reset" onClick={() => setCount(0)}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}