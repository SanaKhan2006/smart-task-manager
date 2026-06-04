import { useState, useEffect } from "react";
import { ref, push, onValue, remove, update } from "firebase/database";
import { db } from "../firebase";

const PRIORITIES = ["low", "medium", "high"];
const CATEGORIES = ["work", "personal", "reminder", "note"];

const priorityColor = {
  low: "text-blue-400 border-blue-400/40",
  medium: "text-yellow-400 border-yellow-400/40",
  high: "text-red-400 border-red-400/40",
};

export default function TaskDashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [filter, setFilter] = useState("all");

  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "medium",
    category: "work",
    dueDate: "",
  });

  useEffect(() => {
    const tasksRef = ref(db, "tasks");
    const unsubscribe = onValue(tasksRef, (snapshot) => {
      const data = snapshot.val();
      if (!data) {
        setTasks([]);
        setLoading(false);
        return;
      }
      const loadedTasks = Object.entries(data)
        .map(([id, value]) => ({ id, ...value }))
        .sort((a, b) => b.createdAt - a.createdAt);
      setTasks(loadedTasks);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleAdd = async () => {
    if (!form.title.trim()) return;
    setAdding(true);
    try {
      const tasksRef = ref(db, "tasks");
      await push(tasksRef, {
        ...form,
        completed: false,
        createdAt: Date.now(),
      });
      setForm({ title: "", description: "", priority: "medium", category: "work", dueDate: "" });
    } catch (err) {
      console.error("Add error:", err);
    } finally {
      setAdding(false);
    }
  };

  const toggleComplete = async (task) => {
    const taskRef = ref(db, `tasks/${task.id}`);
    await update(taskRef, { completed: !task.completed });
  };

  const deleteTask = async (id) => {
    const taskRef = ref(db, `tasks/${id}`);
    await remove(taskRef);
  };

  const filtered =
    filter === "all" ? tasks : tasks.filter((t) => t.category === filter);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-green-400 tracking-widest uppercase">
          [ Task Board ]
        </h1>
        <span className="text-gray-500 text-sm">{tasks.length} tasks</span>
      </div>

      <div className="border border-green-500/30 rounded-lg p-5 bg-gray-900/60 space-y-3">
        <p className="text-green-400 text-xs tracking-widest uppercase mb-2">+ New Task</p>
        <input
          className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 text-sm"
          placeholder="Task title *"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <textarea
          className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 text-sm resize-none"
          placeholder="Description (optional)"
          rows={2}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <div className="grid grid-cols-3 gap-3">
          <select
            className="bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-green-500"
            value={form.priority}
            onChange={(e) => setForm({ ...form, priority: e.target.value })}
          >
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)} Priority</option>
            ))}
          </select>
          <select
            className="bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-green-500"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
            ))}
          </select>
          <input
            type="date"
            className="bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-green-500"
            value={form.dueDate}
            onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
          />
        </div>
        <button
          onClick={handleAdd}
          disabled={adding || !form.title.trim()}
          className="w-full py-2 bg-green-500 hover:bg-green-400 disabled:opacity-40 text-gray-950 font-bold rounded tracking-widest uppercase text-sm transition-all"
        >
          {adding ? "Adding..." : "Add Task"}
        </button>
      </div>

      <div className="flex gap-2 flex-wrap">
        {["all", ...CATEGORIES].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded text-xs tracking-wider uppercase transition-all ${
              filter === f
                ? "bg-green-500/20 text-green-400 border border-green-500"
                : "border border-gray-700 text-gray-500 hover:border-gray-500"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-12 text-green-400 animate-pulse">Connecting...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-12 text-gray-600">No tasks found. Add one above!</div>
      ) : (
        <div className="space-y-3">
          {filtered.map((task) => (
            <div
              key={task.id}
              className={`border rounded-lg p-4 bg-gray-900/60 flex items-start gap-4 transition-all ${
                task.completed ? "border-gray-800 opacity-50" : "border-gray-700 hover:border-green-500/40"
              }`}
            >
              <button
                onClick={() => toggleComplete(task)}
                className={`mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                  task.completed
                    ? "bg-green-500 border-green-500 text-gray-950"
                    : "border-gray-600 hover:border-green-500"
                }`}
              >
                {task.completed && <span className="text-xs font-bold">✓</span>}
              </button>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`font-semibold text-sm ${task.completed ? "line-through text-gray-600" : "text-white"}`}>
                    {task.title}
                  </span>
                  <span className={`text-xs border rounded px-1.5 py-0.5 ${priorityColor[task.priority]}`}>
                    {task.priority}
                  </span>
                  <span className="text-xs border border-gray-700 rounded px-1.5 py-0.5 text-gray-500">
                    {task.category}
                  </span>
                  {task.dueDate && (
                    <span className="text-xs text-gray-500">📅 {task.dueDate}</span>
                  )}
                </div>
                {task.description && (
                  <p className="text-gray-500 text-xs mt-1">{task.description}</p>
                )}
              </div>
              <button
                onClick={() => deleteTask(task.id)}
                className="text-gray-700 hover:text-red-400 transition-colors text-lg leading-none flex-shrink-0"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}