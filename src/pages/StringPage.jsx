import { useState } from "react";

export default function StringPage() {
  const [input, setInput] = useState("");
  const [text, setText] = useState("");

  const handleSubmit = () => {
    setText(input);
  };

  return (
    <div className="page">
      <div className="string-card">
        <h2>String Operations</h2>

        <div className="string-input-row">
          <input
            type="text"
            placeholder="Enter alphabets only"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button className="submit-btn" onClick={handleSubmit}>
            Submit
          </button>
        </div>

        <div className="result-box">
          <p><b>Original:</b> {text || "No input"}</p>
          <p><b>Reversed:</b> {text ? text.split("").reverse().join("") : "No input"}</p>
          <p><b>Length:</b> {text.length}</p>
          <p><b>Uppercase:</b> {text ? text.toUpperCase() : "No input"}</p>
          <p><b>Lowercase:</b> {text ? text.toLowerCase() : "No input"}</p>
        </div>
      </div>
    </div>
  );
}