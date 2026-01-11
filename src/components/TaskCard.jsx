import { useState } from "react";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { useTasks } from "../context/TaskContext";
import EditTaskOverlay from "./EditTaskOverlay";
import ViewTaskModal from "./ViewTaskModal";

const priorityColors = {
  Low: "bg-green-100 text-green-700",
  Medium: "bg-yellow-100 text-yellow-700",
  High: "bg-red-100 text-red-700",
};

const tagColors = [
  "bg-blue-100 text-blue-700",
  "bg-purple-100 text-purple-700",
  "bg-pink-100 text-pink-700",
  "bg-green-100 text-green-700",
  "bg-yellow-100 text-yellow-700",
];

export default function TaskCard({ task }) {
  const { deleteTask } = useTasks();

  const [editOpen, setEditOpen] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);

  const { attributes, listeners, setNodeRef, transform } =
    useDraggable({
      id: task.id,
      disabled: editOpen || viewOpen,
    });

  const style = {
    transform: CSS.Translate.toString(transform),
  };

  return (
    <>
      
      <div
        ref={setNodeRef}
        style={style}
        {...listeners}
        {...attributes}
        onClick={() => setViewOpen(true)}
        className="bg-white border border-slate-200
                   p-4 rounded-xl shadow-sm mb-3
                   text-sm text-slate-700
                   overflow-hidden
                   cursor-grab active:cursor-grabbing"
      >
       
        <h4 className="font-semibold text-slate-800">
          {task.title}
        </h4>

        
        {task.priority && (
          <span
            className={`inline-block mt-1 text-xs px-2 py-0.5 rounded-md
                        ${priorityColors[task.priority]}`}
          >
            {task.priority}
          </span>
        )}

        
        {task.description && (
          <p
            className="text-slate-600 mt-2
                       break-all whitespace-normal overflow-hidden"
          >
            {task.description}
          </p>
        )}

       
        {task.tags && task.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {task.tags.map((tag, index) => (
              <span
                key={index}
                className={`text-xs px-2 py-0.5 rounded-md
                            ${tagColors[index % tagColors.length]}
                            break-all overflow-hidden`}
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        
        {task.dueDate && (
          <div
            className="inline-flex items-center mt-2
                       bg-indigo-100 text-indigo-700
                       text-xs px-2 py-0.5 rounded-md"
          >
            {task.dueDate}
          </div>
        )}

        
        <div className="flex gap-4 mt-3 text-sm">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setEditOpen(true);
            }}
            className="text-indigo-500 hover:underline"
          >
            Edit
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              deleteTask(task.id);
            }}
            className="text-rose-500 hover:underline"
          >
            Delete
          </button>
        </div>
      </div>

      
      {viewOpen && (
        <ViewTaskModal
          task={task}
          onClose={() => setViewOpen(false)}
          onEdit={() => {
            setViewOpen(false);
            setEditOpen(true);
          }}
        />
      )}

      
      {editOpen && (
        <EditTaskOverlay
          task={task}
          onClose={() => setEditOpen(false)}
        />
      )}
    </>
  );
}
