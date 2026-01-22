import { useState } from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { ChevronDown, User } from 'lucide-react'
import Card from './Card'
import Avatar from './Avatar'

interface Staff {
  id: string
  name: string
  role: string
  department: string
  avatar: string
  status: string
}

interface ServiceRequestCard {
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

interface ServiceRequestCardProps {
  card: ServiceRequestCard
  staff: Staff[]
  onAssign: (cardId: number, staffId: string | undefined) => void
  onClick: (card: ServiceRequestCard) => void
}

export default function ServiceRequestCard({ card, staff, onAssign, onClick }: ServiceRequestCardProps) {
  const [showAssignDropdown, setShowAssignDropdown] = useState(false)
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const assignedStaff = staff.find(s => s.id === card.assignedTo)

  const handleAssign = (staffId: string | undefined) => {
    onAssign(card.id, staffId)
    setShowAssignDropdown(false)
  }

  const handleClick = (e: React.MouseEvent) => {
    // Don't trigger card click if clicking on assign button
    if ((e.target as HTMLElement).closest('.assign-button')) return
    onClick(card)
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
      <Card className="bg-white hover:shadow-md transition-all">
        <div className="space-y-md">
          <h4 className="font-medium text-neutral-900 leading-snug">
            {card.title}
          </h4>

          <div className="flex flex-wrap gap-xs">
            {(card.tags || []).map((tag) => (
              <span
                key={tag}
                className="px-sm py-xs rounded text-xs font-medium bg-neutral-100 text-neutral-700"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="pt-md border-t border-neutral-200 flex items-center justify-between">
            <div className="flex items-center gap-sm">
              <Avatar name={assignedStaff ? assignedStaff.avatar : 'U'} size="sm" />
              <span className="text-xs text-neutral-500">
                {assignedStaff ? assignedStaff.name : 'Unassigned'}
              </span>
            </div>

            <div className="relative">
              <button
                onClick={() => setShowAssignDropdown(!showAssignDropdown)}
                className="assign-button flex items-center gap-xs px-sm py-xs rounded text-xs bg-neutral-100 hover:bg-neutral-200 transition-colors"
              >
                <User className="w-3 h-3" />
                <ChevronDown className="w-3 h-3" />
              </button>

              {showAssignDropdown && (
                <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-neutral-200 rounded-md shadow-lg z-50">
                  <div className="py-1">
                    <button
                      onClick={() => handleAssign(undefined)}
                      className="w-full text-left px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-100"
                    >
                      Unassign
                    </button>
                    {staff.map((member) => (
                      <button
                        key={member.id}
                        onClick={() => handleAssign(member.id)}
                        className="w-full text-left px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-100 flex items-center gap-2"
                      >
                        <Avatar name={member.avatar} size="sm" />
                        <div>
                          <div className="font-medium">{member.name}</div>
                          <div className="text-xs text-neutral-500">{member.role} • {member.department}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}