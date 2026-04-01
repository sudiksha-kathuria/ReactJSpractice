// SUDIKSHA KATHURIA 24BDS0257

import { useState } from "react";
import "./App.css";

function App() {

  // useState (state management)
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");

  // Arrow function + Number() conversion
  const handleAdd = () => {
    setResult(Number(num1) + Number(num2));
  };

  const handleSubtract = () => {
    setResult(Number(num1) - Number(num2));
  };

  return (
    <div className="calculator">

      <h3>Basic Calculator</h3>

      <p className="details">
        Name: Sudiksha Kathuria <br />
        Reg. No.: 24BDS0257
      </p>

      {/* Controlled inputs */}
      <input
        type="number"
        placeholder="Enter first number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter second number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      {/* Event handling (onClick) */}
      <div className="buttons">
        <button onClick={handleAdd}>Addition</button>
        <button onClick={handleSubtract}>Subtraction</button>
      </div>

      <h2>Result: {result}</h2>

    </div>
  );
}

export default App;
