import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import { useDroppable } from "@dnd-kit/core";

import useTaskStore from "../store/useTaskStore";

import TaskCard from "./TaskCard";

function Column({ status }) {
  const tasks = useTaskStore((state) => state.tasks);

  const filters = useTaskStore((state) => state.filters);

  const filteredTasks = tasks.filter((task) => {
    const matchesStatus = task.status === status;

    const matchesPriority =
      filters.priority === "" || task.priority === filters.priority;

    const matchesAssignee =
      filters.assignee === "" ||
      (task.assignee || "")
        .toLowerCase()
        .includes(filters.assignee.toLowerCase());

    return matchesStatus && matchesPriority && matchesAssignee;
  });

  const { setNodeRef } = useDroppable({
    id: status,
  });

  return (
    <div ref={setNodeRef} className="bg-slate-800 rounded-xl p-4 min-h-[500px]">
      <h2 className="text-2xl font-semibold mb-4">{status}</h2>

      <SortableContext
        items={filteredTasks.map((task) => task.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-4">
          {filteredTasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}

          {filteredTasks.length === 0 && (
            <p className="text-gray-400">No Tasks</p>
          )}
        </div>
      </SortableContext>
    </div>
  );
}

export default Column;
