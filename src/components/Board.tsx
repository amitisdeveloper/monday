import { useState } from 'react'
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  KeyboardSensor,
  closestCenter,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable'
import { createPortal } from 'react-dom'
import Column from './Column'
import TaskCard from './TaskCard'

interface TaskItem {
  id: number
  title: string
  status: 'not_started' | 'in_progress' | 'completed'
  assignee: string
  dueDate: string
  priority: 'low' | 'medium' | 'high'
}

interface ColumnData {
  key: string
  label: string
  color: string
}

interface BoardProps {
  initialTasks: TaskItem[]
  columns: ColumnData[]
}

export default function Board({ initialTasks, columns }: BoardProps) {
  const [tasks, setTasks] = useState<TaskItem[]>(initialTasks)
  const [activeTask, setActiveTask] = useState<TaskItem | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event
    const task = tasks.find(t => t.id === active.id)
    setActiveTask(task || null)
  }

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event
    if (!over) return

    const activeId = active.id
    const overId = over.id

    if (activeId === overId) return

    const activeTask = tasks.find(t => t.id === activeId)
    const overTask = tasks.find(t => t.id === overId)

    if (!activeTask) return

    // If dropping over a column
    if (columns.some(col => col.key === overId)) {
      const newStatus = overId as TaskItem['status']
      if (activeTask.status !== newStatus) {
        setTasks(prev => prev.map(t => t.id === activeId ? { ...t, status: newStatus } : t))
      }
      return
    }

    // If dropping over another task
    if (overTask) {
      const activeIndex = tasks.findIndex(t => t.id === activeId)
      const overIndex = tasks.findIndex(t => t.id === overId)

      if (activeTask.status === overTask.status) {
        // Reorder within same column
        setTasks(prev => arrayMove(prev, activeIndex, overIndex))
      } else {
        // Move to different column
        setTasks(prev => {
          const newTasks = [...prev]
          newTasks[activeIndex] = { ...activeTask, status: overTask.status }
          return arrayMove(newTasks, activeIndex, overIndex)
        })
      }
    }
  }

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveTask(null)
  }

  const handleTaskClick = (task: TaskItem) => {
    console.log('Task clicked:', task.id)
    // Placeholder for modal
  }

  const getTasksByStatus = (status: string) => tasks.filter(t => t.status === status)

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
      autoScroll={true}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg overflow-x-auto pb-md">
        {columns.map((column) => (
          <Column
            key={column.key}
            id={column.key}
            label={column.label}
            tasks={getTasksByStatus(column.key)}
            onTaskClick={handleTaskClick}
          />
        ))}
      </div>
      {createPortal(
        <DragOverlay>
          {activeTask ? (
            <TaskCard task={activeTask} onClick={() => {}} />
          ) : null}
        </DragOverlay>,
        document.body
      )}
    </DndContext>
  )
}