import { ReactNode, useState } from 'react'

interface TabItem {
  id: string
  label: string
  icon?: ReactNode
}

interface TabsProps {
  items: TabItem[]
  defaultTab?: string
  onChange?: (tabId: string) => void
  children: (activeTab: string) => ReactNode
}

export default function Tabs({ 
  items, 
  defaultTab, 
  onChange, 
  children 
}: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab || items[0]?.id)

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId)
    onChange?.(tabId)
  }

  return (
    <div className="w-full">
      <div className="flex border-b border-neutral-200 gap-0">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => handleTabChange(item.id)}
            className={`px-lg py-md font-medium text-sm transition-colors border-b-2 -mb-[2px] flex items-center gap-sm ${
              activeTab === item.id
                ? 'text-primary-600 border-primary-500'
                : 'text-neutral-600 border-transparent hover:text-neutral-900'
            }`}
          >
            {item.icon && <span>{item.icon}</span>}
            {item.label}
          </button>
        ))}
      </div>
      <div className="mt-lg">
        {children(activeTab)}
      </div>
    </div>
  )
}
