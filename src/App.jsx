import React from "react";
import TaskManager from "./components/TaskManager";

function App() {
  const tasks = [
    { name: "Learn React", completed: false },
    { name: "Build a project", completed: false },
    { name: "Read documentation", completed: false },
    { name: "Practice coding", completed: false },
  ];

  return (
    <div>
      <TaskManager tasks={tasks} />
    </div>
  );
}

export default App;
