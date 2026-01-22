interface AvatarProps {
  name: string
  image?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  variant?: 'circle' | 'square'
}

export default function Avatar({ 
  name, 
  image, 
  size = 'md', 
  variant = 'circle' 
}: AvatarProps) {
  const sizeClasses = {
    sm: 'w-6 h-6 text-xs',
    md: 'w-8 h-8 text-sm',
    lg: 'w-10 h-10 text-base',
    xl: 'w-12 h-12 text-lg',
  }

  const shapeClasses = {
    circle: 'rounded-full',
    square: 'rounded-lg',
  }

  const initials = name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()

  const colors = [
    'bg-primary-500',
    'bg-success-500',
    'bg-warning-500',
    'bg-danger-500',
    'bg-info-500',
  ]

  const colorIndex = name.charCodeAt(0) % colors.length
  const bgColor = colors[colorIndex]

  if (image) {
    return (
      <img
        src={image}
        alt={name}
        className={`${sizeClasses[size]} ${shapeClasses[variant]} object-cover`}
      />
    )
  }

  return (
    <div
      className={`${sizeClasses[size]} ${shapeClasses[variant]} ${bgColor} text-white flex items-center justify-center font-semibold`}
      title={name}
    >
      {initials}
    </div>
  )
}
