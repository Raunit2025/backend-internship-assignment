import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const res = await api.get("/tasks");
        setTasks(res.data);
      } catch {
        localStorage.removeItem("token");
        navigate("/");
      }
    };

    loadTasks();
  }, [navigate]);

  const handleAddTask = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      await api.post("/tasks", { title, description });
      setTitle("");
      setDescription("");

      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch {
      setMessage("Error creating task");
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(tasks.filter((task) => task.id !== id));
    } catch {
      setMessage("Error deleting task");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="container">
      <h2>Dashboard</h2>

      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>

      <h3>Create Task</h3>

      <form onSubmit={handleAddTask}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit">Add Task</button>
      </form>

      <p className="message">{message}</p>

      <h3>
        Your Tasks
        <span className="badge">{tasks.length}</span>
      </h3>

      {tasks.length === 0 ? (
        <p>No tasks yet</p>
      ) : (
        tasks.map((task) => (
          <div key={task.id} className="task-card">
            <strong>{task.title}</strong>
            <p>{task.description}</p>
            <button onClick={() => handleDelete(task.id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
}

export default Dashboard;
