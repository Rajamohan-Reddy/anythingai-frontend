import { useEffect, useState } from "react";
import { getTasks, createTask, deleteTask, updateTask } from "../services/api";

function Dashboard({ setIsLoggedIn }) {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const fetchTasks = async () => {
    try {
      const data = await getTasks();
      if (Array.isArray(data)) {
        setTasks(data);
      } else {
        localStorage.removeItem("token");
        setIsLoggedIn(false);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    await createTask({ title, description });
    setTitle("");
    setDescription("");
    fetchTasks();
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    fetchTasks();
  };

  const handleEdit = (task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description);
  };

  const handleUpdate = async (id) => {
    await updateTask(id, {
      title: editTitle,
      description: editDescription,
    });
    setEditingId(null);
    fetchTasks();
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  };

  return (
    <>
      <div className="dashboard-header">
        <h2>Dashboard</h2>
        <button className="secondary" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="dashboard-layout">
        {/* LEFT - Create Task */}
        <div className="section-card form-card">
          <h3>Create Task</h3>

          <form onSubmit={handleCreate}>
            <input
              value={title}
              placeholder="Task title"
              onChange={(e) => setTitle(e.target.value)}
            />

            <input
              value={description}
              placeholder="Task description"
              onChange={(e) => setDescription(e.target.value)}
            />

            <button type="submit" className="primary">
              Add Task
            </button>
          </form>
        </div>

        {/* RIGHT - Task List */}
        <div className="section-card">
          <h3>Your Tasks</h3>

          <div className="task-list-container">
            {tasks.length === 0 && <p>No tasks yet.</p>}

            {tasks.map((task) => (
              <div key={task.id} className="task-item">
                {editingId === task.id ? (
                  <div style={{ width: "100%" }}>
                    <input
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                    />
                    <input
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                    />

                    <div style={{ display: "flex", gap: "8px" }}>
                      <button
                        className="primary"
                        onClick={() => handleUpdate(task.id)}
                      >
                        Save
                      </button>

                      <button
                        className="secondary"
                        onClick={() => setEditingId(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div>
                      <div className="task-title">{task.title}</div>
                      <div className="task-desc">{task.description}</div>
                    </div>

                    <div style={{ display: "flex", gap: "8px" }}>
                      <button
                        className="secondary"
                        onClick={() => handleEdit(task)}
                      >
                        Edit
                      </button>

                      <button
                        className="danger"
                        onClick={() => handleDelete(task.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
