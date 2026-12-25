
import { useState } from 'react'
import { Plus, Pencil, Trash2, CheckSquare } from 'lucide-react'
import TaskForm from './components/TaskForm'
import { useTaskStore } from './store/task.store'
import { useProjectStore } from '../projects/store/project.store'
import type { Task } from './types/task.types'
import type { TaskFormData } from './schemas/task.schema'

function Tasks() {
  const tasks = useTaskStore((state) => state.tasks)
  const addTask = useTaskStore((state) => state.addTask)
  const updateTask = useTaskStore((state) => state.updateTask)
  const deleteTask = useTaskStore((state) => state.deleteTask)

  const projects = useProjectStore((state) => state.projects)

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [selectedTask, setSelectedTask] = useState<Task | undefined>()

  // Search and filter states
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [projectFilter, setProjectFilter] = useState('all')

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus =
      statusFilter === 'all' || task.status === statusFilter

    const matchesPriority =
      priorityFilter === 'all' || task.priority === priorityFilter

    const matchesProject =
      projectFilter === 'all' || task.projectId === projectFilter

    return (
      matchesSearch &&
      matchesStatus &&
      matchesPriority &&
      matchesProject
    )
  })

  // Clear all filters
  const clearFilters = () => {
    setSearchQuery('')
    setStatusFilter('all')
    setPriorityFilter('all')
    setProjectFilter('all')
  }

  const handleCreate = (data: TaskFormData) => {
    addTask({
      ...data,
      dueDate: data.dueDate || null,
    })

    setIsFormOpen(false)
  }

  const handleUpdate = (data: TaskFormData) => {
    if (!selectedTask) return

    updateTask(selectedTask.id, {
      ...data,
      dueDate: data.dueDate || null,
    })

    setSelectedTask(undefined)
    setIsFormOpen(false)
  }

  const handleDelete = (task: Task) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${task.title}"?`,
    )

    if (confirmed) {
      deleteTask(task.id)
    }
  }

  const getProjectName = (projectId: string) => {
    return (
      projects.find((project) => project.id === projectId)?.name ??
      'Unknown Project'
    )
  }

  const getStatusLabel = (status: Task['status']) => {
    const labels = {
      todo: 'To Do',
      'in-progress': 'In Progress',
      done: 'Done',
    }

    return labels[status]
  }

  const getPriorityColor = (priority: Task['priority']) => {
    const colors = {
      low: 'bg-slate-100 text-slate-600',
      medium: 'bg-amber-100 text-amber-700',
      high: 'bg-red-100 text-red-700',
    }

    return colors[priority]
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Tasks</h2>
          <p className="mt-1 text-sm text-slate-500">
            Manage and organize your tasks.
          </p>
        </div>

        <button
          onClick={() => {
            setSelectedTask(undefined)
            setIsFormOpen(true)
          }}
          disabled={projects.length === 0}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          <Plus size={18} />
          New Task
        </button>
      </div>

      {/* Project warning */}
      {projects.length === 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          Create a project first before adding tasks.
        </div>
      )}

      {/* Search and Filters */}
      <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
        >
          <option value="all">All Statuses</option>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>

        <select
          value={priorityFilter}
          onChange={(event) => setPriorityFilter(event.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
        >
          <option value="all">All Priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <select
          value={projectFilter}
          onChange={(event) => setProjectFilter(event.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
        >
          <option value="all">All Projects</option>
          {projects.map((project) => (
            <option key={project.id} value={project.id}>
              {project.name}
            </option>
          ))}
        </select>
      </div>

      {/* Task Results */}
      {tasks.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <CheckSquare className="mx-auto text-slate-400" size={36} />
          <h3 className="mt-3 text-lg font-semibold text-slate-800">
            No tasks yet
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Create your first task to get started.
          </p>
        </div>
      ) : filteredTasks.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <h3 className="text-lg font-semibold text-slate-800">
            No matching tasks found
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Try changing your search or filters.
          </p>

          <button
            onClick={clearFilters}
            className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="break-words font-semibold text-slate-800">
                    {task.title}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {getProjectName(task.projectId)}
                  </p>
                </div>

                <div className="flex shrink-0 gap-2">
                  <button
                    onClick={() => {
                      setSelectedTask(task)
                      setIsFormOpen(true)
                    }}
                    aria-label={`Edit ${task.title}`}
                    className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-blue-600"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    onClick={() => handleDelete(task)}
                    aria-label={`Delete ${task.title}`}
                    className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>

              {task.description && (
                <p className="mt-3 text-sm text-slate-600">
                  {task.description}
                </p>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                  {getStatusLabel(task.status)}
                </span>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${getPriorityColor(task.priority)}`}
                >
                  {task.priority.charAt(0).toUpperCase() +
                    task.priority.slice(1)} Priority
                </span>
              </div>

              {task.dueDate && (
                <p className="mt-3 text-xs text-slate-500">
                  Due: {task.dueDate}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Task Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
            <h3 className="mb-5 text-xl font-bold text-slate-800">
              {selectedTask ? 'Edit Task' : 'Create New Task'}
            </h3>

            <TaskForm
              initialData={selectedTask}
              onSubmit={selectedTask ? handleUpdate : handleCreate}
              onCancel={() => {
                setIsFormOpen(false)
                setSelectedTask(undefined)
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default Tasks
