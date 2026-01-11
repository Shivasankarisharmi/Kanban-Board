import { useDroppable } from "@dnd-kit/core";
import { useTasks } from "../context/TaskContext";
import TaskCard from "./TaskCard";

const colors = {
  todo: "bg-blue-50",
  inprogress: "bg-yellow-50",
  done: "bg-emerald-50",
};

const borders = {
  todo: "border-blue-200",
  inprogress: "border-yellow-200",
  done: "border-emerald-200",
};

export default function Column({ status, title }) {
  const { tasks } = useTasks();

  const { setNodeRef } = useDroppable({
    id: status,
  });

  const list = tasks.filter((task) => task.status === status);

  return (
    <div
      ref={setNodeRef}
      className={`${colors[status]}
                  ${borders[status]}
                  p-4 rounded-2xl
                  border shadow-sm
                  min-h-72`}
    >
      <h3 className="font-semibold mb-4 text-slate-700 flex items-center justify-between">
        <span>{title}</span>
        <span className="text-sm text-slate-500">
          ({list.length})
        </span>
      </h3>

      <div className="space-y-3">
        {list.length === 0 ? (
          <p className="text-sm text-slate-400 text-center py-6">
            No tasks
          </p>
        ) : (
          list.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))
        )}
      </div>
    </div>
  );
}
