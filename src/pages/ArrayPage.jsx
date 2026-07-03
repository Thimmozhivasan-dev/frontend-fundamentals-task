import { useState } from "react";

export default function ArrayPage() {
  const [input, setInput] = useState("");
  const [arr, setArr] = useState([]);

  const handleSubmit = () => {
    const numbers = input
       .trim()
      .split(/[,\s]+/)
      .map((n) => Number(n))
      .filter((n) => !isNaN(n));

    setArr(numbers);
  };

  return (
    <div className="page">
      <div className="array-card">
        <h2>Array Operations</h2>

        <div className="array-input-row">
          <input type="text"
            placeholder="Enter numbers (Example: 10,20,30,40) or (10 20 30 40)"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button className="submit-btn" onClick={handleSubmit}>
            Submit
          </button>
        </div>

        <div className="result-box">
          <p><b>Original Array :</b> {arr.length ? arr.join(", ") : "No input"}</p>

          <p>
            <b>Largest :</b>{" "}
            {arr.length ? Math.max(...arr) : "No input"}
          </p>

          <p>
            <b>Smallest :</b>{" "}
            {arr.length ? Math.min(...arr) : "No input"}
          </p>

          <p>
            <b>Ascending :</b>{" "}
            {arr.length ? [...arr].sort((a, b) => a - b).join(", ") : "No input"}
          </p> 

          <p>
            <b>Descending :</b>{" "}
            {arr.length ? [...arr].sort((a, b) => b - a).join(", ") : "No input"}
          </p>
        </div>
      </div>
    </div>
  );
}