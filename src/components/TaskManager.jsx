import React, { useState } from "react";

const TaskManager = ({ tasks }) => {
  const [taskList, setTaskList] = useState(tasks);

  const handleToggle = (index) => {
    const updatedTasks = [...taskList];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    setTaskList(updatedTasks);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Task Manager</h2>
      <ul style={styles.list}>
        {taskList.map((task, index) => (
          <li key={index} style={styles.item}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => handleToggle(index)}
              style={styles.checkbox}
            />
            <span
              style={{
                ...styles.text,
                ...(task.completed ? styles.completed : {}),
              }}
            >
              {task.name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

// Inline styles
const styles = {
  container: {
    width: "400px",
    margin: "20px auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    boxShadow: "0px 4px 6px rgba(0,0,0,0.1)",
    backgroundColor: "#fafafa",
    fontFamily: "Arial, sans-serif",
  },
  heading: {
    textAlign: "center",
    marginBottom: "15px",
    color: "#333",
  },
  list: {
    listStyleType: "none",
    padding: 0,
  },
  item: {
    display: "flex",
    alignItems: "center",
    margin: "8px 0",
  },
  checkbox: {
    marginRight: "10px",
  },
  text: {
    fontSize: "18px",
    color: "#333",
  },
  completed: {
    textDecoration: "line-through",
    color: "gray",
  },
};

export default TaskManager;
