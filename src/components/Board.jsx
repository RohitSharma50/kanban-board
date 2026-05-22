import {
  DndContext,
  closestCenter,
  DragOverlay,
} from "@dnd-kit/core";

import { arrayMove } from "@dnd-kit/sortable";

import { useState } from "react";

import Column from "./Column";
import TaskCard from "./TaskCard";

import { COLUMNS } from "../utils/constants";

import useTaskStore from "../store/useTaskStore";

function Board() {
  const tasks = useTaskStore(
    (state) => state.tasks
  );

  const reorderTasks = useTaskStore(
    (state) => state.reorderTasks
  );

  const moveTask = useTaskStore(
    (state) => state.moveTask
  );

  const [activeTask, setActiveTask] =
    useState(null);

  const handleDragStart = (event) => {
    const task = tasks.find(
      (t) => t.id === event.active.id
    );

    setActiveTask(task);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;

    setActiveTask(null);

    if (!over) return;

    const activeTaskData = tasks.find(
      (task) => task.id === active.id
    );

    if (COLUMNS.includes(over.id)) {
      moveTask(active.id, over.id);
      return;
    }

    const overTaskData = tasks.find(
      (task) => task.id === over.id
    );

    if (!overTaskData) return;

    if (
      activeTaskData.status !==
      overTaskData.status
    ) {
      moveTask(
        active.id,
        overTaskData.status
      );

      return;
    }

    const oldIndex = tasks.findIndex(
      (task) => task.id === active.id
    );

    const newIndex = tasks.findIndex(
      (task) => task.id === over.id
    );

    const updatedTasks = arrayMove(
      tasks,
      oldIndex,
      newIndex
    );

    reorderTasks(updatedTasks);
  };

  return (
    <DndContext
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {COLUMNS.map((column) => (
          <Column
            key={column}
            status={column}
          />
        ))}
      </div>

      <DragOverlay>
        {activeTask ? (
          <div className="scale-105 opacity-90">
            <TaskCard task={activeTask} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}

export default Board;