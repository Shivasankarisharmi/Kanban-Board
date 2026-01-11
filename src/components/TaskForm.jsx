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
      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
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

  const label = "block text-xs text-slate-500 mb-1";

  return (
    <form
      onSubmit={submit}
      className="bg-white border border-slate-200 rounded-2xl
                 shadow-sm w-full max-w-6xl mx-auto
                 px-4 sm:px-6 py-5 mb-8"
    >
      <h2 className="text-lg font-semibold mb-5 text-center text-slate-700">
        Add Task
      </h2>

      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className={label}>Task Title</label>
          <input
            className={input}
            value={form.title}
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
          />
        </div>

        <div>
          <label className={label}>Description</label>
          <input
            className={input}
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className={label}>Status</label>
          <select
            className={input}
            value={form.status}
            onChange={(e) =>
              setForm({ ...form, status: e.target.value })
            }
          >
            <option value="todo">To Do</option>
            <option value="inprogress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        <div>
          <label className={label}>Priority</label>
          <select
            className={input}
            value={form.priority}
            onChange={(e) =>
              setForm({ ...form, priority: e.target.value })
            }
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className={label}>Tags (comma separated)</label>
          <input
            className={input}
            value={form.tags}
            onChange={(e) =>
              setForm({ ...form, tags: e.target.value })
            }
          />
        </div>

        <div>
          <label className={label}>Deadline</label>
          <input
            type="date"
            className={input}
            value={form.dueDate}
            onChange={(e) =>
              setForm({ ...form, dueDate: e.target.value })
            }
          />
        </div>
      </div>

      <div className="flex justify-center">
        <button
          type="submit"
          className="bg-indigo-500 hover:bg-indigo-600
                     text-white px-8 py-2 rounded-lg transition"
        >
          Add Task
        </button>
      </div>
    </form>
  );
}
