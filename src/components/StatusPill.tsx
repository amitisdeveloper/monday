interface StatusPillProps {
  status: 'not_started' | 'in_progress' | 'completed' | 'blocked' | 'archived'
  size?: 'sm' | 'md'
}

const statusConfig = {
  not_started: {
    bg: 'bg-neutral-100',
    text: 'text-neutral-700',
    dot: 'bg-neutral-400',
    label: 'Not Started',
  },
  in_progress: {
    bg: 'bg-info-100',
    text: 'text-info-700',
    dot: 'bg-info-500',
    label: 'In Progress',
  },
  completed: {
    bg: 'bg-success-100',
    text: 'text-success-700',
    dot: 'bg-success-500',
    label: 'Completed',
  },
  blocked: {
    bg: 'bg-danger-100',
    text: 'text-danger-700',
    dot: 'bg-danger-500',
    label: 'Blocked',
  },
  archived: {
    bg: 'bg-warning-100',
    text: 'text-warning-700',
    dot: 'bg-warning-500',
    label: 'Archived',
  },
}

export default function StatusPill({ status, size = 'md' }: StatusPillProps) {
  const config = statusConfig[status]
  const sizeClasses = size === 'sm' ? 'px-sm py-xs text-xs' : 'px-md py-sm text-sm'

  return (
    <span
      className={`inline-flex items-center gap-xs rounded-full font-medium ${config.bg} ${config.text} ${sizeClasses}`}
    >
      <span className={`w-2 h-2 rounded-full ${config.dot}`} />
      {config.label}
    </span>
  )
}
