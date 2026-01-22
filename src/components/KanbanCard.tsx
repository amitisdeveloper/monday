import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import Card from './Card'
import Avatar from './Avatar'

interface KanbanCard {
  id: number
  title: string
  assignee: string
  tags: string[]
  status: string
}

interface KanbanCardProps {
  card: KanbanCard
  onClick: (card: KanbanCard) => void
}

export default function KanbanCard({ card, onClick }: KanbanCardProps) {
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

  const handleClick = () => {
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
            <Avatar name={card.assignee || ''} size="sm" />
            <span className="text-xs text-neutral-500">
              {(card.assignee || '').split(' ')[0]}
            </span>
          </div>
        </div>
      </Card>
    </div>
  )
}