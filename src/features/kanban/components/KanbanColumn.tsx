import { useDroppable } from '@dnd-kit/core'
import type { ReactNode } from 'react'
import type { TaskStatus } from '../../tasks/types/task.types'

interface KanbanColumnProps {
  title: string
  status: TaskStatus
  taskCount: number
  children: ReactNode
}

function KanbanColumn({
  title,
  status,
  taskCount,
  children,
}: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: status,
  })

  const statusColors: Record<TaskStatus, string> = {
    todo: 'bg-slate-100 text-slate-700',
    'in-progress': 'bg-amber-100 text-amber-700',
    done: 'bg-emerald-100 text-emerald-700',
  }


  return (
    <section
        ref={setNodeRef}
        className={`flex min-h-[400px] min-w-0 flex-col rounded-xl p-3 transition-colors sm:p-4 ${
          isOver ? 'bg-blue-100' : 'bg-slate-100'
        }`}
      >
      <div className="mb-4 flex items-center justify-between gap-2">
        <h3 className="font-semibold text-slate-800">{title}</h3>

        <span
          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusColors[status]}`}
        >
          {taskCount}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3">
        {children}
      </div>
    </section>
  )
}

export default KanbanColumn
