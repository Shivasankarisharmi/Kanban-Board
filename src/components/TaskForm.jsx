import { useState } from "react";
import { useTasks } from "../context/TaskContext";

export default function TaskForm() {
  const { addTask } = useTasks();

  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "todo",
    priority: "Medium",
    tags: "",
    dueDate: "",
  });

  const submit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;

    addTask({
      ...form,
      tags: form.tags.split(",").map(t => t.trim()).filter(Boolean),
    });

    setForm({
      title: "",
      description: "",
      status: "todo",
      priority: "Medium",
      tags: "",
      dueDate: "",
    });
  };

  const input =
    "border border-slate-300 bg-white h-11 px-3 text-sm rounded w-full text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-300";

  return (
    <form
      onSubmit={submit}
      className="bg-white/80 backdrop-blur border border-white rounded-2xl
                 shadow-md w-full max-w-6xl mx-auto
                 px-4 sm:px-6 py-5 mb-8"
    >
      <h2 className="text-lg font-semibold mb-4 text-center text-slate-700">
        Add Task
      </h2>

      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <input
          className={input}
          placeholder="Task title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <input
          className={input}
          placeholder="Task description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <select
          className={input}
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <option value="todo">To Do</option>
          <option value="inprogress">In Progress</option>
          <option value="done">Done</option>
        </select>

        <select
          className={input}
          value={form.priority}
          onChange={(e) => setForm({ ...form, priority: e.target.value })}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
        <input
          className={input}
          placeholder="Tags (comma separated)"
          value={form.tags}
          onChange={(e) => setForm({ ...form, tags: e.target.value })}
        />
        <input
          type="date"
          className={input}
          value={form.dueDate}
          onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
        />
      </div>

      <div className="flex justify-center">
        <button className="bg-indigo-500 hover:bg-indigo-600 text-white px-8 py-2 rounded-lg transition">
          Add Task
        </button>
      </div>
    </form>
  );
}
