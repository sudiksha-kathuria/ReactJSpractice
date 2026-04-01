// SUDIKSHA KATHURIA 24BDS0257

import React, { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [taskList, setTaskList] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTaskList([...taskList, task]);
    setTask("");
  };

  return (
    <div className="todo-container">
      <h1>Todo List</h1>

      <p>
        Name: Sudiksha Kathuria <br />
        Reg. No.: 24BDS0257
      </p>

      <input
        type="text"
        placeholder="Enter a new task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>Add Task</button>

      <ul>
        {taskList.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;