import { useState } from 'react'
import { Plus, Pencil, Trash2, FolderKanban } from 'lucide-react'
import { useProjectStore } from './store/project.store'
import type { Project } from './types/project.types'
import type { ProjectFormData } from './schemas/project.schema'
import ProjectForm from './components/ProjectForm'
import { useTaskStore } from '../tasks/store/task.store'

function Projects() {
  const projects = useProjectStore((state) => state.projects)
  const addProject = useProjectStore((state) => state.addProject)
  const updateProject = useProjectStore((state) => state.updateProject)
  const deleteProject = useProjectStore((state) => state.deleteProject)
  const tasks = useTaskStore((state) => state.tasks)

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const handleCreate = (data: ProjectFormData) => {
    addProject(data)
    setIsFormOpen(false)
  }

  const handleEdit = (project: Project) => {
    setSelectedProject(project)
    setIsFormOpen(true)
  }

  const handleUpdate = (data: ProjectFormData) => {
    if (!selectedProject) return

    updateProject(selectedProject.id, data)
    setSelectedProject(null)
    setIsFormOpen(false)
  }

   const handleDelete = (project: Project) => {
   const hasAssociatedTasks = tasks.some(
     (task) => task.projectId === project.id,
   )
  
   if (hasAssociatedTasks) {
     window.alert(
       'This project cannot be deleted because it has associated tasks. Move or delete those tasks first.',
     )
     return
   }
  
   const confirmed = window.confirm(
     `Are you sure you want to delete "${project.name}"?`,
   )
  
   if (confirmed) {
     deleteProject(project.id, false)
   }
} 

  const handleCancel = () => {
    setIsFormOpen(false)
    setSelectedProject(null)
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Projects</h1>
          <p className="mt-1 text-sm text-slate-500">
            Organize and manage your projects.
          </p>
        </div>

        <button
          onClick={() => {
            setSelectedProject(null)
            setIsFormOpen(true)
          }}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          <Plus size={18} />
          New Project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <FolderKanban size={42} className="mx-auto text-slate-400" />
          <h2 className="mt-4 text-lg font-semibold text-slate-800">
            No projects yet
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Create your first project to get started.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                    <FolderKanban size={22} />
                  </div>

                  <div className="min-w-0">
                    <h2 className="truncate font-semibold text-slate-900">
                      {project.name}
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Created{' '}
                      {new Date(project.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 gap-1">
                  <button
                    onClick={() => handleEdit(project)}
                    aria-label={`Edit ${project.name}`}
                    className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-blue-600"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    onClick={() => handleDelete(project)}
                    aria-label={`Delete ${project.name}`}
                    className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>

              <p className="mt-4 min-h-12 text-sm leading-6 text-slate-600">
                {project.description || 'No description provided.'}
              </p>
            </article>
          ))}
        </div>
      )}

      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-form-title"
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
          >
            <h2
              id="project-form-title"
              className="mb-5 text-xl font-bold text-slate-900"
            >
              {selectedProject ? 'Edit Project' : 'Create New Project'}
            </h2>

            <ProjectForm
              initialData={selectedProject ?? undefined}
              onSubmit={selectedProject ? handleUpdate : handleCreate}
              onCancel={handleCancel}
            />
          </div>
        </div>
      )}
    </section>
  )
}

export default Projects
