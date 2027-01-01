
import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:5000/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [filter, setFilter] = useState("all");
  const [editId, setEditId] = useState(null);

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();
      setTasks(data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add or update task
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    try {
      const url = editId ? `${API}/${editId}` : API;

      const res = await fetch(url, {
        method: editId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title,
          description
        })
      });

      if (!res.ok) throw new Error("Unable to save task");

      setTitle("");
      setDescription("");
      setEditId(null);

      fetchTasks();
    } catch (error) {
      alert(error.message);
    }
  };

  // Toggle completion
  const toggleTask = async (task) => {
    try {
      const res = await fetch(`${API}/${task.id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          completed: !task.completed
        })
      });

      if (!res.ok) throw new Error("Unable to update task");

      fetchTasks();
    } catch (error) {
      alert(error.message);
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    if (!window.confirm("Delete this task?")) return;

    try {
      const res = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      if (!res.ok) throw new Error("Unable to delete task");

      fetchTasks();
    } catch (error) {
      alert(error.message);
    }
  };

  // Edit task
  const editTask = (task) => {
    setTitle(task.title);
    setDescription(task.description || "");
    setEditId(task.id);
  };

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const completed = tasks.filter((task) => task.completed).length;

  return (
    <div className="container">

      <header>
        <h1>My Todo List</h1>
        <p>Keep track of your daily tasks.</p>
      </header>

      {/* Add Task Form */}
      <form className="task-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter task title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Enter description (optional)..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit">
          {editId ? "Update Task" : "Add Task"}
        </button>

        {editId && (
          <button
            type="button"
            className="cancel"
            onClick={() => {
              setEditId(null);
              setTitle("");
              setDescription("");
            }}
          >
            Cancel
          </button>
        )}
      </form>

      {/* Task Summary */}
      <div className="summary">
        <span>Total: {tasks.length}</span>
        <span>Completed: {completed}</span>
        <span>Pending: {tasks.length - completed}</span>
      </div>

      {/* Filters */}
      <div className="filters">
        {["all", "active", "completed"].map((item) => (
          <button
            key={item}
            className={filter === item ? "selected" : ""}
            onClick={() => setFilter(item)}
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </button>
        ))}
      </div>

      {/* Task List */}
      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <p className="empty">No tasks found.</p>
        ) : (
          filteredTasks.map((task) => (
            <div className="task" key={task.id}>

              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task)}
              />

              <div className="task-info">
                <h3 className={task.completed ? "done" : ""}>
                  {task.title}
                </h3>
                <p>{task.description}</p>
              </div>

              <div className="actions">
                <button onClick={() => editTask(task)}>
                  Edit
                </button>

                <button
                  className="delete"
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>
              </div>

            </div>
          ))
        )}
      </div>

    </div>
  );
}

export default App;
