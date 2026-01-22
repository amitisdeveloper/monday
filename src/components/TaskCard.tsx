import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { ReactNode } from 'react'
import Card from './Card'
import Avatar from './Avatar'

interface TaskItem {
  id: number
  title: string
  status: 'not_started' | 'in_progress' | 'completed'
  assignee: string
  dueDate: string
  priority: 'low' | 'medium' | 'high'
}

interface TaskCardProps {
  task: TaskItem
  onClick: (task: TaskItem) => void
}

const priorityColors = {
  low: 'text-neutral-600 bg-neutral-100',
  medium: 'text-warning-600 bg-warning-100',
  high: 'text-danger-600 bg-danger-100',
}

export default function TaskCard({ task, onClick }: TaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const handleClick = () => {
    onClick(task)
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`cursor-grab active:cursor-grabbing ${isDragging ? 'opacity-50 scale-105 shadow-lg' : ''}`}
      onClick={handleClick}
    >
      <Card className="hover:shadow-md">
        <div className="space-y-md">
          <div>
            <h4 className="font-medium text-neutral-900 mb-sm">
              {task.title}
            </h4>
            <div
              className={`inline-block px-sm py-xs rounded text-xs font-medium ${
                priorityColors[task.priority]
              }`}
            >
              {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} Priority
            </div>
          </div>

          <div className="flex items-center justify-between pt-md border-t border-neutral-200">
            <div className="flex items-center gap-sm">
              <Avatar name={task.assignee} size="sm" />
              <span className="text-xs text-neutral-600">
                {task.assignee.split(' ')[0]}
              </span>
            </div>
            <span className="text-xs text-neutral-500">{task.dueDate}</span>
          </div>
        </div>
      </Card>
    </div>
  )
}