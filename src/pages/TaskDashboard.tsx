import { Plus } from 'lucide-react'
import { useState, useEffect } from 'react'
import Button from '../components/Button'
import PageContainer from '../components/PageContainer'
import KanbanBoard from '../components/KanbanBoard'
import tasksData from '../db/tasks.json'

interface KanbanCard {
  id: number
  title: string
  assignee: string
  tags: string[]
  status: string
  priority?: string
  description?: string
}

const STORAGE_KEY = 'taskdashboard_tasks_v1'

export default function TaskDashboard() {
  const [cards, setCards] = useState<KanbanCard[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'Medium'
  })

  useEffect(() => {
    loadTasks()
  }, [])

  const loadTasks = () => {
    try {
      setLoading(true)
      const storedTasks = localStorage.getItem(STORAGE_KEY)
      
      if (storedTasks) {
        setCards(JSON.parse(storedTasks))
      } else {
        setCards(tasksData as KanbanCard[])
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasksData))
      }
    } catch (error) {
      console.error('Error loading tasks:', error)
      setCards(tasksData as KanbanCard[])
    } finally {
      setLoading(false)
    }
  }

  const saveTasks = (updatedCards: KanbanCard[]) => {
    setCards(updatedCards)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedCards))
  }

  const handleAddTask = () => {
    if (!formData.title.trim()) return

    const newTask: KanbanCard = {
      id: Date.now(),
      title: formData.title,
      description: formData.description || '',
      status: 'todo',
      priority: formData.priority,
      assignee: 'Unassigned',
      tags: []
    }

    saveTasks([...cards, newTask])
    setFormData({ title: '', description: '', priority: 'Medium' })
    setShowAddModal(false)
  }

  const handleCardStatusUpdate = (updatedCards: KanbanCard[]) => {
    saveTasks(updatedCards)
  }

  const columns = [
    {
      id: 'todo',
      title: 'To Do',
      color: 'bg-neutral-100 border-neutral-300',
    },
    {
      id: 'in_progress',
      title: 'In Progress',
      color: 'bg-blue-100 border-blue-300',
    },
    {
      id: 'review',
      title: 'Review',
      color: 'bg-purple-100 border-purple-300',
    },
    {
      id: 'done',
      title: 'Done',
      color: 'bg-green-100 border-green-300',
    },
  ]

  if (loading) {
    return (
      <PageContainer
        title="Task Dashboard"
        description="Manage tasks with an intuitive Kanban board"
        action={<Button icon={<Plus className="w-4 h-4" />}>New Task</Button>}
      >
        <div className="flex items-center justify-center h-96">
          <p className="text-gray-500">Loading tasks...</p>
        </div>
      </PageContainer>
    )
  }

  return (
    <PageContainer
      title="Task Dashboard"
      description="Manage tasks with an intuitive Kanban board"
      action={<Button icon={<Plus className="w-4 h-4" />} onClick={() => setShowAddModal(true)}>New Task</Button>}
    >
      <KanbanBoard 
        initialCards={cards} 
        columns={columns} 
        onCardStatusUpdate={handleCardStatusUpdate}
        onTasksChange={saveTasks}
      />

      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96 shadow-lg">
            <h2 className="text-lg font-semibold mb-4">Add New Task</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Task title"
                  className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Task description (optional)"
                  className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  rows={3}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Priority
                </label>
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Critical</option>
                </select>
              </div>
            </div>

            <div className="flex gap-3 justify-end mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 text-neutral-700 border border-neutral-300 rounded-lg hover:bg-neutral-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddTask}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                Add Task
              </button>
            </div>
          </div>
        </div>
      )}
    </PageContainer>
  )
}
