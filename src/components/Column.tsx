import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import TaskCard from './TaskCard'

interface TaskItem {
  id: number
  title: string
  status: 'not_started' | 'in_progress' | 'completed'
  assignee: string
  dueDate: string
  priority: 'low' | 'medium' | 'high'
}

interface ColumnProps {
  id: string
  label: string
  tasks: TaskItem[]
  onTaskClick: (task: TaskItem) => void
}

export default function Column({ id, label, tasks, onTaskClick }: ColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id,
  })

  return (
    <div className="flex-shrink-0 w-full md:w-auto">
      <div className="space-y-md">
        <div className="flex items-center justify-between px-md py-sm">
          <h3 className="text-sm font-semibold text-neutral-900">
            {label}
            <span className="ml-sm text-neutral-500">
              ({tasks.length})
            </span>
          </h3>
        </div>

        <div
          ref={setNodeRef}
          className={`space-y-sm min-h-[200px] p-2 rounded-lg transition-colors ${
            isOver ? 'bg-blue-50 border-2 border-dashed border-blue-300' : ''
          }`}
        >
          <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} onClick={onTaskClick} />
            ))}
          </SortableContext>

          <button className="w-full py-md px-md border-2 border-dashed border-neutral-300 rounded-lg text-neutral-500 hover:border-neutral-400 hover:text-neutral-600 transition-colors font-medium text-sm">
            + Add Task
          </button>
        </div>
      </div>
    </div>
  )
}