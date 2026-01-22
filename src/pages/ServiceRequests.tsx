import { Plus } from 'lucide-react'
import { useState, useEffect } from 'react'
import Button from '../components/Button'
import PageContainer from '../components/PageContainer'
import KanbanBoard from '../components/KanbanBoard'
import ServiceRequestCard from '../components/ServiceRequestCard'
import { useServiceRequests } from '../hooks/useServiceRequests'

interface ServiceRequest {
  id: string
  serviceNo: string
  issueDate: string
  project: string
  site: string
  primarySystem: string
  subSystem: string
  partNo: string
  primarySystemStatus: string
  complaintStatus: string
  fault: string
}

interface Staff {
  id: string
  name: string
  role: string
  department: string
  avatar: string
  status: string
}

interface KanbanCard {
  id: number
  originalId?: string
  title: string
  assignee: string
  tags: string[]
  status: string
  priority?: string
  description?: string
  assignedTo?: string
}

const STORAGE_KEY = 'servicerequests_tasks_v1'

export default function ServiceRequests() {
  const { serviceRequestsData, staffData, loading, error } = useServiceRequests()
  const [serviceRequests, setServiceRequests] = useState<ServiceRequest[]>([])
  const [staff, setStaff] = useState<Staff[]>([])
  const [cards, setCards] = useState<KanbanCard[]>([])
  const [showAddModal, setShowAddModal] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'Medium'
  })

  useEffect(() => {
    if (serviceRequestsData && staffData) {
      setServiceRequests(serviceRequestsData)
      setStaff(staffData)

      // Load persisted assignments
      const storedAssignments = localStorage.getItem('service_requests_assignments_v1')
      const assignments = storedAssignments ? JSON.parse(storedAssignments) : {}

      // Convert service requests to kanban cards
      const kanbanCards: KanbanCard[] = serviceRequestsData.map((sr: ServiceRequest, index: number) => ({
        id: Date.now() + index, // Generate unique number id
        originalId: sr.id,
        title: `${sr.serviceNo} - ${sr.fault}`,
        assignee: sr.site,
        tags: [sr.primarySystem, sr.complaintStatus],
        status: mapStatus(sr.complaintStatus),
        priority: 'Medium',
        description: `Project: ${sr.project}\nPrimary System: ${sr.primarySystem}\nSub System: ${sr.subSystem}`,
        assignedTo: assignments[sr.id] || undefined
      }))

      setCards(kanbanCards)
    }
  }, [serviceRequestsData, staffData])

  const mapStatus = (complaintStatus: string) => {
    switch (complaintStatus.toLowerCase()) {
      case 'open':
        return 'todo'
      case 'in progress':
      case 'in_progress':
        return 'in_progress'
      case 'resolved':
        return 'done'
      default:
        return 'todo'
    }
  }

  const handleAddTask = () => {
    if (!formData.title.trim()) return

    const newTask: KanbanCard = {
      id: Date.now(),
      originalId: 'new',
      title: formData.title,
      description: formData.description || '',
      status: 'todo',
      priority: formData.priority,
      assignee: 'Unassigned',
      tags: []
    }

    setCards([...cards, newTask])
    setFormData({ title: '', description: '', priority: 'Medium' })
    setShowAddModal(false)
  }

  const handleCardStatusUpdate = (updatedCards: KanbanCard[]) => {
    setCards(updatedCards)
  }

  const handleAssign = (cardId: number, staffId: string | undefined) => {
    const updatedCards = cards.map(card =>
      card.id === cardId ? { ...card, assignedTo: staffId } : card
    )
    setCards(updatedCards)

    // Persist assignments
    const assignments = updatedCards.reduce((acc, card) => {
      if (card.assignedTo && card.originalId && card.originalId !== 'new') {
        acc[card.originalId] = card.assignedTo
      }
      return acc
    }, {} as Record<string, string>)
    localStorage.setItem('service_requests_assignments_v1', JSON.stringify(assignments))
  }

  const renderCard = (card: KanbanCard, onClick: (card: KanbanCard) => void) => (
    <ServiceRequestCard
      key={card.id}
      card={card as any} // Type assertion since ServiceRequestCard expects assignedTo
      staff={staff}
      onAssign={handleAssign}
      onClick={onClick}
    />
  )

  const columns = [
    {
      id: 'todo',
      title: 'Open',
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
      title: 'Resolved',
      color: 'bg-green-100 border-green-300',
    },
  ]

  if (loading) {
    return (
      <PageContainer
        title="Service Requests"
        description="Manage service requests with an intuitive Kanban board"
        action={<Button icon={<Plus className="w-4 h-4" />}>New Request</Button>}
      >
        <div className="flex items-center justify-center h-96">
          <p className="text-gray-500">Loading service requests...</p>
        </div>
      </PageContainer>
    )
  }

  return (
    <PageContainer
      title="Service Requests"
      description="Manage service requests with an intuitive Kanban board"
      action={<Button icon={<Plus className="w-4 h-4" />} onClick={() => setShowAddModal(true)}>New Request</Button>}
    >
      <KanbanBoard
        initialCards={cards}
        columns={columns}
        onCardStatusUpdate={handleCardStatusUpdate}
        onTasksChange={setCards}
        renderCard={renderCard}
      />

      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96 shadow-lg">
            <h2 className="text-lg font-semibold mb-4">Add New Service Request</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Service request title"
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
                  placeholder="Service request description (optional)"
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
                Add Request
              </button>
            </div>
          </div>
        </div>
      )}
    </PageContainer>
  )
}