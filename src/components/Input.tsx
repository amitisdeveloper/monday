import { ReactNode } from 'react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helpText?: string
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
}

export default function Input({
  label,
  error,
  helpText,
  icon,
  iconPosition = 'left',
  className = '',
  ...props
}: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-neutral-700 mb-sm">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && iconPosition === 'left' && (
          <div className="absolute left-md top-1/2 transform -translate-y-1/2 text-neutral-400">
            {icon}
          </div>
        )}
        <input
          className={`input-base ${icon && iconPosition === 'left' ? 'pl-2xl' : ''} ${
            icon && iconPosition === 'right' ? 'pr-2xl' : ''
          } ${error ? 'border-danger-500 focus:ring-danger-500' : ''} ${className}`}
          {...props}
        />
        {icon && iconPosition === 'right' && (
          <div className="absolute right-md top-1/2 transform -translate-y-1/2 text-neutral-400">
            {icon}
          </div>
        )}
      </div>
      {error && <p className="text-danger-600 text-xs mt-xs">{error}</p>}
      {helpText && <p className="text-neutral-500 text-xs mt-xs">{helpText}</p>}
    </div>
  )
}
