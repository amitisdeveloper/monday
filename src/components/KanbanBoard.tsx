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
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable'
import { createPortal } from 'react-dom'
import KanbanColumn from './KanbanColumn'
import KanbanCard from './KanbanCard'
import { updateComplaintStatus } from '../services/kanbanService'

interface KanbanCard {
  id: number
  title: string
  assignee: string
  tags: string[]
  status: string
}

interface ColumnData {
  id: string
  title: string
  color: string
}

interface KanbanBoardProps {
  initialCards: KanbanCard[]
  columns: ColumnData[]
  onCardStatusUpdate?: (cards: KanbanCard[]) => void
  onTasksChange?: (cards: KanbanCard[]) => void
  renderCard?: (card: KanbanCard, onClick: (card: KanbanCard) => void) => React.ReactNode
}

export default function KanbanBoard({ initialCards, columns, onCardStatusUpdate, onTasksChange, renderCard }: KanbanBoardProps) {
  const [cards, setCards] = useState<KanbanCard[]>(initialCards)
  const [activeCard, setActiveCard] = useState<KanbanCard | null>(null)
  const [previousStatus, setPreviousStatus] = useState<string | null>(null)

  const updateCards = (updatedCards: KanbanCard[]) => {
    setCards(updatedCards)
    if (onTasksChange) {
      onTasksChange(updatedCards)
    }
  }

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
    const card = cards.find(c => c.id === active.id)
    setActiveCard(card || null)
    if (card) {
      setPreviousStatus(card.status)
    }
  }

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event
    if (!over) return

    const activeId = active.id
    const overId = over.id

    if (activeId === overId) return

    const activeCard = cards.find(c => c.id === activeId)
    const overCard = cards.find(c => c.id === overId)

    if (!activeCard) return

    // If dropping over a column
    if (columns.some(col => col.id === overId)) {
      const newStatus = overId as string
      if (activeCard.status !== newStatus) {
        updateCards(cards.map(c => c.id === activeId ? { ...c, status: newStatus } : c))
      }
      return
    }

    // If dropping over another card
    if (overCard) {
      const activeIndex = cards.findIndex(c => c.id === activeId)
      const overIndex = cards.findIndex(c => c.id === overId)

      if (activeCard.status === overCard.status) {
        // Reorder within same column
        updateCards(arrayMove(cards, activeIndex, overIndex))
      } else {
        // Move to different column
        const newCards = [...cards]
        newCards[activeIndex] = { ...activeCard, status: overCard.status }
        updateCards(arrayMove(newCards, activeIndex, overIndex))
      }
    }
  }

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active } = event
    const card = cards.find(c => c.id === active.id)

    setActiveCard(null)

    if (card && previousStatus && card.status !== previousStatus) {
      try {
        await updateComplaintStatus(card.id.toString(), { status: card.status });

        if (onCardStatusUpdate) {
          onCardStatusUpdate(cards)
        }
      } catch (error) {
        console.error('Error updating card status:', error)
        updateCards(cards.map(c => c.id === active.id ? { ...c, status: previousStatus } : c))
      }
    }

    setPreviousStatus(null)
  }

  const handleCardClick = (card: KanbanCard) => {
    console.log('Card clicked:', card.id)
    // Placeholder for modal
  }

  const getCardsByStatus = (status: string) => cards.filter(c => c.status === status)

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
      autoScroll={true}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
        {columns.map((column) => (
          <KanbanColumn
            key={column.id}
            id={column.id}
            title={column.title}
            color={column.color}
            cards={getCardsByStatus(column.id)}
            onCardClick={handleCardClick}
            renderCard={renderCard}
          />
        ))}
      </div>
      {createPortal(
        <DragOverlay>
          {activeCard ? (
            <KanbanCard card={activeCard} onClick={() => {}} />
          ) : null}
        </DragOverlay>,
        document.body
      )}
    </DndContext>
  )
}