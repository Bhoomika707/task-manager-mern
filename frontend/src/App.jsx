import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const token = localStorage.getItem("token");

  // 🔹 LOGIN
  const login = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email: "bhoomikashetty098@gmail.com",
          password: "hari123"
        }
      );


      console.log("Login Success:", res.data);

      localStorage.setItem("token", res.data.token);

      // reload to fetch tasks
      window.location.reload();

    } catch (err) {
      console.log("Login Error:", err.response?.data || err.message);
    }
  };
  const register = async () => {
  try {
    const res = await axios.post(
      "http://localhost:5000/api/auth/register",
      {
        name: "Bhoomika",
        email: "bhoomikashetty098@gmail.com",
        password: "hari123"
      }
    );
    console.log("Registered:", res.data);
  } catch (err) {
    console.log(err.response?.data || err.message);
  }
};

  // 🔹 GET TASKS
  const getTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/tasks", {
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
        "http://localhost:5000/api/tasks",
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
      await axios.delete(`http://localhost:5000/api/tasks/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      getTasks();
    } catch (err) {
      console.log("Delete Task Error:", err.response?.data || err.message);
    }
  };

  // 🔹 LOAD TASKS ON START
  useEffect(() => {
    if (token) {
      getTasks();
    }
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Task Manager</h1>

      {/* 🔐 LOGIN */}
      {!token && (
  <>
    <button onClick={login}>Login</button>
    <button onClick={register} style={{ marginLeft: "10px" }}>
      Register
    </button>
  </>
)}
      {/* 📋 TASK UI */}
      {token && (
        <>
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter task"
          />
          <button onClick={addTask}>Add</button>

          <ul>
            {tasks.map((t) => (
              <li key={t._id}>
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