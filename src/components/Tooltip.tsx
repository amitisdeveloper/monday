import { ReactNode, useState } from 'react'

interface TooltipProps {
  content: string
  children: ReactNode
  position?: 'top' | 'bottom' | 'left' | 'right'
}

export default function Tooltip({ content, children, position = 'top' }: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false)

  const positionClasses = {
    top: 'bottom-full mb-md -translate-x-1/2 left-1/2',
    bottom: 'top-full mt-md -translate-x-1/2 left-1/2',
    left: 'right-full mr-md top-1/2 -translate-y-1/2',
    right: 'left-full ml-md top-1/2 -translate-y-1/2',
  }

  return (
    <div className="relative inline-block">
      <div
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
      >
        {children}
      </div>

      {isVisible && (
        <div
          className={`absolute ${positionClasses[position]} bg-neutral-900 text-white text-xs px-md py-sm rounded-lg whitespace-nowrap z-40 animate-fade-in`}
        >
          {content}
          <div
            className={`absolute w-2 h-2 bg-neutral-900 rotate-45 ${
              position === 'top'
                ? 'top-full left-1/2 -translate-x-1/2 -translate-y-1/2'
                : position === 'bottom'
                ? 'bottom-full left-1/2 -translate-x-1/2 translate-y-1/2'
                : position === 'left'
                ? 'left-full top-1/2 -translate-y-1/2 translate-x-1/2'
                : 'right-full top-1/2 -translate-y-1/2 -translate-x-1/2'
            }`}
          />
        </div>
      )}
    </div>
  )
}
