import { ReactNode } from 'react'
import { X } from 'lucide-react'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: ReactNode
  footer?: ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

export default function Modal({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  footer,
  size = 'md'
}: ModalProps) {
  if (!isOpen) return null

  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-2xl',
  }

  return (
    <div className="fixed inset-0 bg-neutral-900 bg-opacity-50 flex items-center justify-center z-50 p-md">
      <div className={`bg-white rounded-xl shadow-xl max-w-full w-full ${sizeClasses[size]} animate-fade-in`}>
        <div className="flex items-center justify-between px-lg py-md border-b border-neutral-200">
          <h2 className="text-heading-4">{title}</h2>
          <button
            onClick={onClose}
            className="p-xs hover:bg-neutral-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-lg max-h-[calc(100vh-200px)] overflow-y-auto">
          {children}
        </div>

        {footer && (
          <div className="px-lg py-md border-t border-neutral-200 flex justify-end gap-md">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}
