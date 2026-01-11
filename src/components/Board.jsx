import {
  DndContext,
  useSensors,
  useSensor,
  MouseSensor,
  TouchSensor,
} from "@dnd-kit/core";
import { useTasks } from "../context/TaskContext";
import Column from "./Column";

export default function Board() {
  const { tasks, updateTask } = useTasks();

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 150, tolerance: 5 },
    })
  );

  const onDragEnd = ({ active, over }) => {
    if (!over) return;
    const task = tasks.find(t => t.id === active.id);
    if (!task) return;
    updateTask(active.id, { ...task, status: over.id });
  };

  return (
    <DndContext sensors={sensors} onDragEnd={onDragEnd}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Column status="todo" title="To Do" />
        <Column status="inprogress" title="In Progress" />
        <Column status="done" title="Done" />
      </div>
    </DndContext>
  );
}
