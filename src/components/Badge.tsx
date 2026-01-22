import { ReactNode } from 'react'

interface BadgeProps {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'primary'
  size?: 'sm' | 'md'
  children: ReactNode
  icon?: ReactNode
}

export default function Badge({ 
  variant = 'default', 
  size = 'md', 
  children, 
  icon 
}: BadgeProps) {
  const variantClasses = {
    default: 'bg-neutral-100 text-neutral-700',
    success: 'bg-success-100 text-success-700',
    warning: 'bg-warning-100 text-warning-700',
    danger: 'bg-danger-100 text-danger-700',
    info: 'bg-info-100 text-info-700',
    primary: 'bg-primary-100 text-primary-700',
  }

  const sizeClasses = {
    sm: 'px-sm py-xs text-xs',
    md: 'px-md py-sm text-sm',
  }

  return (
    <span className={`inline-flex items-center gap-xs rounded-full font-medium ${variantClasses[variant]} ${sizeClasses[size]}`}>
      {icon && <span>{icon}</span>}
      {children}
    </span>
  )
}
