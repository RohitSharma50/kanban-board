import { create } from "zustand";
import { persist } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";

const useTaskStore = create(
  persist(
    (set, get) => ({
      tasks: [],

      history: [],

      filters: {
        priority: "",
        assignee: "",
      },

      setFilters: (filters) => {
        set({
          filters,
        });
      },

      addTask: (task) => {
        const newTask = {
          id: uuidv4(),
          ...task,
          createdAt: Date.now(),
        };

        set((state) => ({
          history: [...state.history, state.tasks],

          tasks: [...state.tasks, newTask],
        }));
      },

      deleteTask: (id) => {
        set((state) => ({
          history: [...state.history, state.tasks],

          tasks: state.tasks.filter((task) => task.id !== id),
        }));
      },

      updateTask: (updatedTask) => {
        set((state) => ({
          history: [...state.history, state.tasks],

          tasks: state.tasks.map((task) =>
            task.id === updatedTask.id ? updatedTask : task,
          ),
        }));
      },

      moveTask: (taskId, newStatus) => {
        set((state) => ({
          history: [...state.history, state.tasks],

          tasks: state.tasks.map((task) =>
            task.id === taskId
              ? {
                  ...task,
                  status: newStatus,
                }
              : task,
          ),
        }));
      },

      reorderTasks: (updatedTasks) => {
        set((state) => ({
          history: [...state.history, state.tasks],

          tasks: updatedTasks,
        }));
      },

      undoAction: () => {
        const history = get().history;

        if (history.length === 0) return;

        const previousTasks = history[history.length - 1];

        set({
          tasks: previousTasks,

          history: history.slice(0, history.length - 1),
        });
      },
    }),
    {
      name: "mini-jira-storage",
    },
  ),
);

export default useTaskStore;
