import { useState } from "react";
import { useTasks } from "../context/TaskContext";

export default function EditTaskOverlay({ task, onClose }) {
  const { updateTask } = useTasks();
  const [form, setForm] = useState({ ...task, tags: task.tags || [] });

  const save = () => {
    updateTask(task.id, form);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center
                    bg-slate-900/20 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-lg p-6">
        <h3 className="text-lg font-semibold mb-4 text-slate-700">
          Edit Task
        </h3>

        <select
          className="border p-2 w-full mb-3 rounded"
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <option value="todo">To Do</option>
          <option value="inprogress">In Progress</option>
          <option value="done">Done</option>
        </select>

        <select
          className="border p-2 w-full mb-3 rounded"
          value={form.priority}
          onChange={(e) => setForm({ ...form, priority: e.target.value })}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <input
          type="date"
          className="border p-2 w-full mb-3 rounded"
          value={form.dueDate || ""}
          onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
        />

        <input
          className="border p-2 w-full mb-3 rounded"
          value={form.tags.join(",")}
          onChange={(e) =>
            setForm({ ...form, tags: e.target.value.split(",").map(t => t.trim()) })
          }
        />

        <textarea
          rows="3"
          className="border p-2 w-full mb-4 rounded"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="text-slate-500">
            Cancel
          </button>
          <button
            onClick={save}
            className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-1 rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
