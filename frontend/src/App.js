// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;


import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  const API_URL = "http://127.0.0.1:8000/api/tasks/";

  const fetchTasks = async () => {
    const res = await axios.get(API_URL);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!title.trim()) return;

    await axios.post(API_URL, {
      title,
      completed: false,
    });

    setTitle("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API_URL}${id}/`);
    fetchTasks();
  };

  const toggleComplete = async (task) => {
    await axios.put(`${API_URL}${task.id}/`, {
      title: task.title,
      completed: !task.completed,
    });
    fetchTasks();
  };

  const startEdit = (task) => {
    setEditId(task.id);
    setEditTitle(task.title);
  };

  const updateTask = async (task) => {
    if (!editTitle.trim()) return;

    await axios.put(`${API_URL}${task.id}/`, {
      title: editTitle,
      completed: task.completed,
    });

    setEditId(null);
    setEditTitle("");
    fetchTasks();
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.heading}>Task Manager</h1>
        <p style={styles.subText}>Django + React CRUD App</p>

        <div style={styles.inputRow}>
          <input
            style={styles.input}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task"
          />
          <button style={styles.addBtn} onClick={addTask}>
            Add Task
          </button>
        </div>

        <div style={styles.list}>
          {tasks.map((task) => (
            <div key={task.id} style={styles.taskItem}>
              {editId === task.id ? (
                <input
                  style={styles.editInput}
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
              ) : (
                <span
                  onClick={() => toggleComplete(task)}
                  style={{
                    ...styles.taskText,
                    textDecoration: task.completed ? "line-through" : "none",
                    color: task.completed ? "gray" : "black",
                  }}
                >
                  {task.title}
                </span>
              )}

              <div style={styles.actions}>
                <span style={styles.badge}>
                  {task.completed ? "Done" : "Pending"}
                </span>

                {editId === task.id ? (
                  <button style={styles.saveBtn} onClick={() => updateTask(task)}>
                    Save
                  </button>
                ) : (
                  <button style={styles.editBtn} onClick={() => startEdit(task)}>
                    Edit
                  </button>
                )}

                <button style={styles.deleteBtn} onClick={() => deleteTask(task.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f4f6f8",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },
  card: {
    width: "100%",
    maxWidth: "750px",
    background: "white",
    padding: "30px",
    borderRadius: "16px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
  },
  heading: { textAlign: "center", margin: 0 },
  subText: { textAlign: "center", color: "#666", marginBottom: "25px" },
  inputRow: { display: "flex", gap: "10px", flexWrap: "wrap" },
  input: {
    flex: 1,
    minWidth: "220px",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "16px",
  },
  addBtn: {
    padding: "12px 18px",
    border: "none",
    borderRadius: "8px",
    background: "#2563eb",
    color: "white",
    cursor: "pointer",
  },
  list: { marginTop: "25px" },
  taskItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "10px",
    padding: "14px",
    borderRadius: "10px",
    background: "#f9fafb",
    marginBottom: "10px",
    border: "1px solid #eee",
    flexWrap: "wrap",
  },
  taskText: { cursor: "pointer", fontSize: "16px" },
  editInput: {
    flex: 1,
    minWidth: "180px",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },
  actions: { display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" },
  badge: {
    fontSize: "13px",
    padding: "5px 10px",
    borderRadius: "20px",
    background: "#fde68a",
    color: "#92400e",
  },
  editBtn: { padding: "7px 10px", border: "none", borderRadius: "6px", cursor: "pointer" },
  saveBtn: {
    padding: "7px 10px",
    border: "none",
    borderRadius: "6px",
    background: "green",
    color: "white",
    cursor: "pointer",
  },
  deleteBtn: {
    padding: "7px 10px",
    border: "none",
    borderRadius: "6px",
    background: "red",
    color: "white",
    cursor: "pointer",
  },
};

export default App;