import { useEffect, useState } from "react";
import API from "../../api/axios";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [filter, setFilter] = useState("all");

  const [editId, setEditId] = useState(null);

  // GET TASKS
  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data.tasks);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // CREATE / UPDATE TASK
  const handleSubmit = async () => {
    try {
      if (editId) {
        await API.patch(`/tasks/${editId}`, {
          title,
          description,
        });
      } else {
        await API.post("/tasks", {
          title,
          description,
        });
      }

      setTitle("");
      setDescription("");
      setEditId(null);
      fetchTasks();
    } catch (err) {
      console.log(err);
    }
  };

  // DELETE
  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  // COMPLETE
  const completeTask = async (id) => {
    await API.patch(`/tasks/${id}/complete`);
    fetchTasks();
  };

  // EDIT MODE
  const startEdit = (task) => {
    setEditId(task._id);
    setTitle(task.title);
    setDescription(task.description);
  };

  // FILTER LOGIC
  const filteredTasks = tasks.filter((task) => {
    if (filter === "all") return true;
    return task.status === filter;
  });

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "auto" }}>
      <h1>Tasks</h1>

      {/* CREATE / EDIT FORM */}
      <div style={{ marginBottom: "20px" }}>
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

        <button onClick={handleSubmit}>
          {editId ? "Update Task" : "Add Task"}
        </button>
      </div>

      {/* FILTERS */}
      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
        <button onClick={() => setFilter("completed")}>
          Completed
        </button>
      </div>

      {/* TASK LIST */}
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {filteredTasks.map((task) => (
          <div
            key={task._id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              borderRadius: "10px",
              background: "#fafafa",
            }}
          >
            {/* TITLE */}
            <h3 style={{ marginBottom: "5px" }}>
              {task.title}
            </h3>

            <p>{task.description}</p>

            {/* STATUS BADGE */}
            <span
              style={{
                padding: "3px 8px",
                borderRadius: "5px",
                background:
                  task.status === "completed"
                    ? "green"
                    : "orange",
                color: "white",
                fontSize: "12px",
              }}
            >
              {task.status}
            </span>

            {/* ACTIONS */}
            <div style={{ marginTop: "10px", display: "flex", gap: "10px" }}>
              <button onClick={() => completeTask(task._id)}>
                Complete
              </button>

              <button onClick={() => startEdit(task)}>
                Edit
              </button>

              <button onClick={() => deleteTask(task._id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}