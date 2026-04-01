// SUDIKSHA KATHURIA 24BDS0257

import { useState } from "react";
import "./App.css";

function App() {
  // Multiple useState hooks
  const [mark1, setMark1] = useState("");
  const [mark2, setMark2] = useState("");
  const [mark3, setMark3] = useState("");
  const [average, setAverage] = useState("");
  const [grade, setGrade] = useState("");

  // Function to calculate grade
  const calculateGrade = () => {

    // Type conversion + arithmetic
    const m1 = Number(mark1);
    const m2 = Number(mark2);
    const m3 = Number(mark3);

    const avg = (m1 + m2 + m3) / 3;
    setAverage(avg.toFixed(2));

    // Conditional logic (if-else if-else)
    if (avg >= 90) {
      setGrade("A+");
    } else if (avg >= 80) {
      setGrade("A");
    } else if (avg >= 70) {
      setGrade("B");
    } else if (avg >= 60) {
      setGrade("C");
    } else if (avg >= 50) {
      setGrade("D");
    } else {
      setGrade("F");
    }
  };

  return (
    <div className="container">

      <h2>Grade Calculator</h2>

      <p className="details">
        Name: Sudiksha Kathuria <br />
        Reg. No.: 24BDS0257
      </p>

      {/* Controlled inputs */}
      <input
        type="number"
        placeholder="Enter marks for Subject 1"
        value={mark1}
        onChange={(e) => setMark1(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter marks for Subject 2"
        value={mark2}
        onChange={(e) => setMark2(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter marks for Subject 3"
        value={mark3}
        onChange={(e) => setMark3(e.target.value)}
      />
      {/* Button with event handling */}
      <button onClick={calculateGrade}>Calculate Grade</button>

      <h2>Average: {average}</h2>
      <h2>Grade: {grade}</h2>

    </div>
  );
}
export default App;
