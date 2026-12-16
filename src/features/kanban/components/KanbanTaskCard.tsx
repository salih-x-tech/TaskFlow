import { useDraggable } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical } from 'lucide-react'
import type { Task } from '../../tasks/types/task.types'

interface KanbanTaskCardProps {
  task: Task
}

function KanbanTaskCard({ task }: KanbanTaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging,
  } = useDraggable({
    id: task.id,
    data: {
      status: task.status,
    },
  })

  const style = {
    transform: CSS.Translate.toString(transform),
  }

  const priorityColors = {
    low: 'bg-slate-100 text-slate-600',
    medium: 'bg-amber-100 text-amber-700',
    high: 'bg-red-100 text-red-700',
  }

  return (
    <article
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`cursor-grab rounded-lg border border-slate-200 bg-white p-4 shadow-sm active:cursor-grabbing ${
        isDragging ? 'z-50 opacity-40' : ''
      }`}
    >
      <div className="flex items-start gap-2">
        <GripVertical
          size={18}
          className="mt-0.5 shrink-0 text-slate-400"
        />

        <div className="min-w-0 flex-1">
          <h4 className="break-words font-semibold text-slate-800">
            {task.title}
          </h4>

          {task.description && (
            <p className="mt-2 break-words text-sm text-slate-500">
              {task.description}
            </p>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-2.5 py-1 text-xs font-medium ${priorityColors[task.priority]}`}
            >
              {task.priority.charAt(0).toUpperCase() +
                task.priority.slice(1)}
            </span>

            {task.dueDate && (
              <span className="text-xs text-slate-500">
                Due: {task.dueDate}
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

export default KanbanTaskCard
