import { useState } from "react"
import useTaskStore from "../store/useTaskStore"
import { PRIORITIES } from "../utils/constants"

function TaskModal({ closeModal }) {
  const addTask = useTaskStore((state) => state.addTask)

  const [task, setTask] = useState({
    title: "",
    description: "",
    priority: "Low",
    assignee: "",
    status: "Todo",
  })

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!task.title.trim()) {
      alert("Title is required")
      return
    }

    addTask(task)

    closeModal()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-slate-800 p-6 rounded-xl w-[400px]">
        <h2 className="text-2xl font-bold mb-4">
          Create Task
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <input
            type="text"
            placeholder="Task title"
            className="w-full p-2 rounded bg-slate-700"
            value={task.title}
            onChange={(e) =>
              setTask({
                ...task,
                title: e.target.value,
              })
            }
          />

          <textarea
            placeholder="Description"
            className="w-full p-2 rounded bg-slate-700"
            value={task.description}
            onChange={(e) =>
              setTask({
                ...task,
                description: e.target.value,
              })
            }
          />

          <input
            type="text"
            placeholder="Assignee"
            className="w-full p-2 rounded bg-slate-700"
            value={task.assignee}
            onChange={(e) =>
              setTask({
                ...task,
                assignee: e.target.value,
              })
            }
          />

          <select
            className="w-full p-2 rounded bg-slate-700"
            value={task.priority}
            onChange={(e) =>
              setTask({
                ...task,
                priority: e.target.value,
              })
            }
          >
            {PRIORITIES.map((priority) => (
              <option
                key={priority}
                value={priority}
              >
                {priority}
              </option>
            ))}
          </select>

          <div className="flex gap-3">
            <button
              type="submit"
              className="bg-blue-500 px-4 py-2 rounded"
            >
              Add
            </button>

            <button
              type="button"
              onClick={closeModal}
              className="bg-gray-500 px-4 py-2 rounded"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default TaskModal