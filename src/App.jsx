import TaskForm from "./components/TaskForm";
import Board from "./components/Board";

export default function App() {
  return (
    <div className="min-h-screen bg-pink-50">
      
      
      <div className="p-4 text-center bg-white shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-700">
          Kanban Board
        </h1>
      </div>

      
      <div className="p-4">
        <TaskForm />
      </div>

      
      <div className="p-4 pt-0">
        <Board />
      </div>

    </div>
  );
}
