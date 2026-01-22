import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  hoverable?: boolean
  header?: ReactNode
  footer?: ReactNode
  noPadding?: boolean
}

export default function Card({ 
  children, 
  className = '', 
  hoverable = false,
  header,
  footer,
  noPadding = false,
}: CardProps) {
  return (
    <div className={`card ${hoverable ? 'card-hover' : ''} ${className}`}>
      {header && (
        <div className="px-lg py-md border-b border-neutral-200">
          {header}
        </div>
      )}
      <div className={noPadding ? '' : 'p-lg'}>
        {children}
      </div>
      {footer && (
        <div className="px-lg py-md border-t border-neutral-200">
          {footer}
        </div>
      )}
    </div>
  )
}
