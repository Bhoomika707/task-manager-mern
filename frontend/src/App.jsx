import { useEffect, useState } from "react";
import axios from "axios";


const API = "https://task-manager-mern-l1lz.onrender.com";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const token = localStorage.getItem("token");

  // 🔹 LOGIN
  const login = async () => {
    try {
      const res = await axios.post(`${API}/api/auth/login`, {
        email: "bhoomikashetty098@gmail.com",
        password: "hari123",
      });

      console.log("Login Success:", res.data);

      localStorage.setItem("token", res.data.token);
      window.location.reload();
    } catch (err) {
      console.log("Login Error:", err.response?.data || err.message);
    }
  };

  // 🔹 REGISTER
  const register = async () => {
    try {
      const res = await axios.post(`${API}/api/auth/register`, {
        name: "Bhoomika",
        email: "bhoomikashetty098@gmail.com",
        password: "hari123",
      });

      console.log("Registered:", res.data);
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  // 🔹 GET TASKS
  const getTasks = async () => {
    try {
      const res = await axios.get(`${API}/api/tasks`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setTasks(res.data);
    } catch (err) {
      console.log("Get Tasks Error:", err.response?.data || err.message);
    }
  };

  // 🔹 ADD TASK
  const addTask = async () => {
    if (!task) return;

    try {
      await axios.post(
        `${API}/api/tasks`,
        { title: task },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTask("");
      getTasks();
    } catch (err) {
      console.log("Add Task Error:", err.response?.data || err.message);
    }
  };

  // 🔹 DELETE TASK
  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API}/api/tasks/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      getTasks();
    } catch (err) {
      console.log("Delete Task Error:", err.response?.data || err.message);
    }
  };

  // 🔹 LOAD TASKS
  useEffect(() => {
    if (token) getTasks();
  }, []);

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "auto" }}>
      <h1 style={{ textAlign: "center" }}>Task Manager</h1>

      {/* 🔐 LOGIN / REGISTER */}
      {!token && (
        <div style={{ display: "flex", gap: "10px" }}>
          <button onClick={login} style={{ flex: 1 }}>
            Login
          </button>
          <button onClick={register} style={{ flex: 1 }}>
            Register
          </button>
        </div>
      )}

      {/* 📋 TASK UI */}
      {token && (
        <>
          <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
            <input
              value={task}
              onChange={(e) => setTask(e.target.value)}
              placeholder="Enter task"
              style={{ flex: 1 }}
            />
            <button onClick={addTask}>Add</button>
          </div>

          <ul style={{ marginTop: "20px" }}>
            {tasks.map((t) => (
              <li
                key={t._id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "10px",
                }}
              >
                {t.title}
                <button onClick={() => deleteTask(t._id)}>❌</button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default App;