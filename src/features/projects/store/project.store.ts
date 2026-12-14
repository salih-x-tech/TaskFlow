import { create } from 'zustand'
import type { Project } from '../types/project.types'

interface ProjectStore {
  projects: Project[]

  addProject: (data: Pick<Project, 'name' | 'description'>) => void

  updateProject: (
    id: string,
    data: Pick<Project, 'name' | 'description'>,
  ) => void

  deleteProject: (id: string, hasAssociatedTasks: boolean) => boolean
}

export const useProjectStore = create<ProjectStore>((set) => ({
  projects: [],

  addProject: (data) => {
    const now = new Date().toISOString()

    const newProject: Project = {
      id: crypto.randomUUID(),
      name: data.name,
      description: data.description,
      createdAt: now,
      updatedAt: now,
    }

    set((state) => ({
      projects: [...state.projects, newProject],
    }))
  },

  updateProject: (id, data) => {
    set((state) => ({
      projects: state.projects.map((project) =>
        project.id === id
          ? {
              ...project,
              ...data,
              updatedAt: new Date().toISOString(),
            }
          : project,
      ),
    }))
  },

  deleteProject: (id, hasAssociatedTasks) => {
    if (hasAssociatedTasks) {
      return false
    }

    set((state) => ({
      projects: state.projects.filter((project) => project.id !== id),
    }))

    return true
  },
}))
