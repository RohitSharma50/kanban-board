import { useState } from "react";

import Board from "./components/Board";

import TaskModal from "./components/TaskModal";

import FilterBar from "./components/FilterBar";

import useTaskStore from "./store/useTaskStore";

function App() {
  const [openModal, setOpenModal] =
    useState(false);

  const undoAction = useTaskStore(
    (state) => state.undoAction
  );

  return (
    <div className="min-h-screen p-6 bg-slate-900 text-white">
      <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
        <h1 className="text-4xl font-bold">
          Mini Jira
        </h1>

        <div className="flex gap-3">
          <button
            onClick={undoAction}
            className="bg-orange-500 px-4 py-2 rounded"
          >
            Undo
          </button>

          <button
            onClick={() =>
              setOpenModal(true)
            }
            className="bg-blue-500 px-4 py-2 rounded"
          >
            Add Task
          </button>
        </div>
      </div>

      <FilterBar />

      <Board />

      {openModal && (
        <TaskModal
          closeModal={() =>
            setOpenModal(false)
          }
        />
      )}
    </div>
  );
}

export default App;