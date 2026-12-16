import { useState } from 'react'
import {
  DndContext,
  DragOverlay,
  closestCorners,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core'

import { useTaskStore } from '../tasks/store/task.store'
import type { Task, TaskStatus } from '../tasks/types/task.types'

import KanbanColumn from './components/KanbanColumn'
import KanbanTaskCard from './components/KanbanTaskCard'

const columns: { title: string; status: TaskStatus }[] = [
  { title: 'To Do', status: 'todo' },
  { title: 'In Progress', status: 'in-progress' },
  { title: 'Done', status: 'done' },
]

function KanbanBoard() {
  const tasks = useTaskStore((state) => state.tasks)
  const updateTask = useTaskStore((state) => state.updateTask)

  const [activeTask, setActiveTask] = useState<Task | null>(null)

  const handleDragStart = (event: DragStartEvent) => {
    const task = tasks.find((item) => item.id === event.active.id)

    setActiveTask(task ?? null)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    setActiveTask(null)

    if (!over) return

    const task = tasks.find((item) => item.id === active.id)
    const newStatus = over.id

    if (
      !task ||
      !columns.some((column) => column.status === newStatus) ||
      task.status === newStatus
    ) {
      return
    }

    updateTask(task.id, {
      title: task.title,
      description: task.description,
      projectId: task.projectId,
      status: newStatus as TaskStatus,
      priority: task.priority,
      dueDate: task.dueDate,
    })
  }

  const getTasksByStatus = (status: TaskStatus) => {
    return tasks.filter((task) => task.status === status)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          Kanban Board
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Drag and drop tasks to update their status.
        </p>
      </div>

      <DndContext
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {columns.map((column) => {
            const columnTasks = getTasksByStatus(column.status)

            return (
              <KanbanColumn
                key={column.status}
                title={column.title}
                status={column.status}
                taskCount={columnTasks.length}
              >
                {columnTasks.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-slate-300 p-4 text-center text-sm text-slate-400">
                    No tasks here
                  </p>
                ) : (
                  columnTasks.map((task) => (
                    <KanbanTaskCard key={task.id} task={task} />
                  ))
                )}
              </KanbanColumn>
            )
          })}
        </div>

        <DragOverlay>
          {activeTask ? (
            <KanbanTaskCard task={activeTask} />
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  )
}

export default KanbanBoard
