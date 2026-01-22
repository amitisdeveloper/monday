import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import KanbanCard from './KanbanCard'

interface KanbanCard {
  id: number
  title: string
  assignee: string
  tags: string[]
  status: string
}

interface KanbanColumnProps {
  id: string
  title: string
  color: string
  cards: KanbanCard[]
  onCardClick: (card: KanbanCard) => void
  renderCard?: (card: KanbanCard, onClick: (card: KanbanCard) => void) => React.ReactNode
}

export default function KanbanColumn({ id, title, color, cards, onCardClick, renderCard }: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id,
  })

  return (
    <div>
      <div className={`rounded-lg border-2 p-md min-h-96 ${color} ${isOver ? 'ring-2 ring-blue-300' : ''}`}>
        <div className="flex items-center justify-between mb-lg pb-md border-b border-opacity-20 border-neutral-400">
          <h3 className="font-semibold text-neutral-900">
            {title}
            <span className="ml-sm text-neutral-600 font-normal">
              ({cards.length})
            </span>
          </h3>
        </div>

        <div
          ref={setNodeRef}
          className="space-y-sm"
        >
          <SortableContext items={cards.map(c => c.id)} strategy={verticalListSortingStrategy}>
            {cards.map((card) => (
              renderCard ? renderCard(card, onCardClick) : <KanbanCard key={card.id} card={card} onClick={onCardClick} />
            ))}
          </SortableContext>

          <button className="w-full py-md px-md border-2 border-dashed border-neutral-400 rounded-lg text-neutral-600 hover:text-neutral-900 hover:border-neutral-600 transition-colors font-medium text-sm">
            + Add Card
          </button>
        </div>
      </div>
    </div>
  )
}