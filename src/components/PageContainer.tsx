import { ReactNode } from 'react'

interface PageContainerProps {
  title: string
  description?: string
  children: ReactNode
  action?: ReactNode
}

export default function PageContainer({
  title,
  description,
  children,
  action,
}: PageContainerProps) {
  const hasHeader = title || description || action

  return (
    <div className={hasHeader ? "space-y-lg" : ""}>
      {hasHeader && (
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-heading-2 text-neutral-900 mb-sm">{title}</h1>
            {description && (
              <p className="text-body text-neutral-600">{description}</p>
            )}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div>{children}</div>
    </div>
  )
}
