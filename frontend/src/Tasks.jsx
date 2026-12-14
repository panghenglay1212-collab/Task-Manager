import { useEffect, useState } from "react";

const API = "http://localhost:8000";

function authHeaders() {
  return {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
    "Content-Type": "application/json",
  };
}

function Tasks({ onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState("");

  useEffect(() => {
    async function loadTasks() {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:8000/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 401) {
        onLogout();
        return;
      }

      const data = await res.json();
      setTasks(data);
    }

    loadTasks();
  }, []);

  async function addTask(e) {
    e.preventDefault();

    const res = await fetch(`${API}/tasks`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({ title: newTitle }),
    });

    const created = await res.json();
    setTasks([...tasks, created]);
    setNewTitle("");
  }

  async function toggleTask(task) {
    const res = await fetch(`${API}/tasks/${task.id}`, {
      method: "PATCH",
      headers: authHeaders(),
      body: JSON.stringify({ is_done: !task.is_done }),
    });

    const updated = await res.json();
    setTasks(tasks.map((t) => (t.id === task.id ? updated : t)));
  }

  async function deleteTask(id) {
    await fetch(`${API}/tasks/${id}`, {
      method: "DELETE",
      headers: authHeaders(),
    });

    setTasks(tasks.filter((t) => t.id !== id));
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="flex items-center justify-between bg-white px-6 py-4 shadow-sm">
        <h1 className="text-xl font-bold text-slate-800">My Tasks</h1>
        <button
          onClick={onLogout}
          className="rounded-lg border border-slate-300 px-3 py-1 text-sm hover:bg-slate-50"
        >
          Logout
        </button>
      </header>

      <main className="mx-auto max-w-xl p-6">
        <form onSubmit={addTask} className="mb-6 flex gap-2">
          <input
            type="text"
            required
            placeholder="New task..."
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="flex-1 rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition hover:bg-blue-700"
          >
            Add
          </button>
        </form>

        {tasks.length === 0 ? (
          <p className="text-slate-500">No tasks yet.</p>
        ) : (
          <ul className="space-y-2">
            {tasks.map((task) => (
              <li
                key={task.id}
                className="flex items-center gap-3 rounded-lg bg-white px-4 py-3 shadow-sm"
              >
                <input
                  type="checkbox"
                  checked={task.is_done}
                  onChange={() => toggleTask(task)}
                  className="h-4 w-4"
                />
                <span
                  className={`flex-1 ${
                    task.is_done
                      ? "text-slate-400 line-through"
                      : "text-slate-800"
                  }`}
                >
                  {task.title}
                </span>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-sm text-red-500 hover:text-red-700"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}

export default Tasks;
