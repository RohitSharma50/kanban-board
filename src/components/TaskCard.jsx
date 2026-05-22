import useTaskStore from "../store/useTaskStore";

import { useSortable } from "@dnd-kit/sortable";

import { CSS } from "@dnd-kit/utilities";

function TaskCard({ task }) {
  const deleteTask = useTaskStore((state) => state.deleteTask);

  const moveTask = useTaskStore((state) => state.moveTask);

  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({
      id: task.id,
    });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="
        bg-slate-700
        p-4
        rounded-lg
        transition-all
      "
    >
      <div
        {...attributes}
        {...listeners}
        className="
          cursor-grab
          active:cursor-grabbing
          mb-3
          text-gray-300
        "
      >
        ☰ Drag
      </div>

      <h3 className="text-lg font-bold">{task.title}</h3>

      <p className="text-sm mt-2">Priority: {task.priority}</p>

      <p className="text-sm">Assignee: {task.assignee || "Unassigned"}</p>

      <div className="flex gap-2 mt-4 flex-wrap">
        {task.status !== "Todo" && (
          <button
            onClick={() => moveTask(task.id, "Todo")}
            className="bg-blue-500 px-3 py-1 rounded"
          >
            Todo
          </button>
        )}

        {task.status !== "In Progress" && (
          <button
            onClick={() => moveTask(task.id, "In Progress")}
            className="bg-yellow-500 px-3 py-1 rounded"
          >
            Progress
          </button>
        )}

        {task.status !== "Done" && (
          <button
            onClick={() => moveTask(task.id, "Done")}
            className="bg-green-500 px-3 py-1 rounded"
          >
            Done
          </button>
        )}

        <button
          onClick={() => deleteTask(task.id)}
          className="bg-red-500 px-3 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
