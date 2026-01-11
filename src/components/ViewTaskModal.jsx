export default function ViewTaskModal({ task, onClose, onEdit }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center
                 bg-slate-900/20 backdrop-blur-sm"
    >
      <div
        className="bg-white rounded-2xl shadow-lg
                   w-full max-w-lg p-6"
      >
       
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-slate-800">
            Task Details
          </h3>
          <button
            onClick={onClose}
            className="text-slate-500 text-xl"
          >
            ×
          </button>
        </div>

        
        <div className="mb-3">
          <p className="text-xs text-slate-500">Title</p>
          <p className="font-semibold text-slate-800">
            {task.title}
          </p>
        </div>

        
        {task.priority && (
          <div className="mb-3">
            <p className="text-xs text-slate-500">Priority</p>
            <span
              className="inline-block bg-indigo-100 text-indigo-700
                         text-xs px-2 py-0.5 rounded-md"
            >
              {task.priority}
            </span>
          </div>
        )}

        
        {task.description && (
          <div className="mb-3">
            <p className="text-xs text-slate-500">Description</p>
            <p
              className="text-slate-700
                         break-all whitespace-normal"
            >
              {task.description}
            </p>
          </div>
        )}

        
        {task.tags && task.tags.length > 0 && (
          <div className="mb-3">
            <p className="text-xs text-slate-500">Tags</p>
            <div className="flex flex-wrap gap-1 mt-1">
              {task.tags.map((tag, index) => (
                <span
                  key={index}
                  className="bg-slate-200 text-slate-700
                             text-xs px-2 py-0.5 rounded-md
                             break-all"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        
        {task.dueDate && (
          <div className="mb-4">
            <p className="text-xs text-slate-500">Deadline</p>
            <p className="text-sm text-slate-700">
              {task.dueDate}
            </p>
          </div>
        )}

       
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="text-slate-500"
          >
            Close
          </button>
          <button
            onClick={onEdit}
            className="bg-indigo-500 hover:bg-indigo-600
                       text-white px-4 py-1 rounded"
          >
            Edit
          </button>
        </div>
      </div>
    </div>
  );
}
