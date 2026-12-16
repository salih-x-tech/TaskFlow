import { create } from 'zustand'
import type { Task } from '../types/task.types'

interface TaskStore {
  tasks: Task[]

  addTask: (data: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void

  updateTask: (
    id: string,
    data: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>,
  ) => void

  deleteTask: (id: string) => void
}

export const useTaskStore = create<TaskStore>((set) => ({
  tasks: [],

  addTask: (data) => {
    const now = new Date().toISOString()

    const newTask: Task = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    }

    set((state) => ({
      tasks: [...state.tasks, newTask],
    }))
  },

  updateTask: (id, data) => {
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              ...data,
              updatedAt: new Date().toISOString(),
            }
          : task,
      ),
    }))
  },

  deleteTask: (id) => {
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),
    }))
  },
}))
