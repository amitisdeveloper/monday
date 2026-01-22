import { useState } from 'react'
import { Plus, MoreVertical } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import Table, { Column } from '../components/Table'
import PageContainer from '../components/PageContainer'
import Avatar from '../components/Avatar'
import Badge from '../components/Badge'
import Dropdown from '../components/Dropdown'

interface Task {
  id: string
  name: string
  assignee: string
  status: 'not_started' | 'in_progress' | 'completed'
  priority: 'low' | 'medium' | 'high'
  dueDate: string
  progress: number
}

export default function TableView() {
  const [sortKey, setSortKey] = useState<keyof Task>('name')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')

  const mockData: Task[] = [
    {
      id: '1',
      name: 'Setup project repository',
      assignee: 'Alice Johnson',
      status: 'completed',
      priority: 'high',
      dueDate: '2024-12-20',
      progress: 100,
    },
    {
      id: '2',
      name: 'Frontend development',
      assignee: 'Bob Smith',
      status: 'in_progress',
      priority: 'high',
      dueDate: '2024-12-25',
      progress: 65,
    },
    {
      id: '3',
      name: 'API integration',
      assignee: 'David Wilson',
      status: 'in_progress',
      priority: 'medium',
      dueDate: '2024-12-24',
      progress: 45,
    },
    {
      id: '4',
      name: 'Design mockups',
      assignee: 'Carol Davis',
      status: 'not_started',
      priority: 'medium',
      dueDate: '2024-12-22',
      progress: 0,
    },
    {
      id: '5',
      name: 'Database design',
      assignee: 'Bob Smith',
      status: 'in_progress',
      priority: 'high',
      dueDate: '2024-12-23',
      progress: 80,
    },
    {
      id: '6',
      name: 'Testing & QA',
      assignee: 'Carol Davis',
      status: 'not_started',
      priority: 'medium',
      dueDate: '2024-12-28',
      progress: 0,
    },
  ]

  const columns: Column<Task>[] = [
    {
      key: 'name',
      label: 'Task Name',
      width: '30%',
      sortable: true,
    },
    {
      key: 'assignee',
      label: 'Assignee',
      width: '20%',
      sortable: true,
      render: (value) => (
        <div className="flex items-center gap-sm">
          <Avatar name={value} size="sm" />
          <span className="text-sm font-medium">{value}</span>
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      width: '15%',
      sortable: true,
      render: (value) => {
        const statusConfig = {
          not_started: { bg: 'bg-neutral-100', text: 'text-neutral-700', label: 'Not Started' },
          in_progress: { bg: 'bg-info-100', text: 'text-info-700', label: 'In Progress' },
          completed: { bg: 'bg-success-100', text: 'text-success-700', label: 'Completed' },
        }
        const config = statusConfig[value as keyof typeof statusConfig]
        return (
          <span className={`px-md py-sm rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
            {config.label}
          </span>
        )
      },
    },
    {
      key: 'priority',
      label: 'Priority',
      width: '12%',
      sortable: true,
      render: (value) => {
        const priorityConfig = {
          low: 'default',
          medium: 'warning',
          high: 'danger',
        }
        return (
          <Badge variant={priorityConfig[value as keyof typeof priorityConfig] as any} size="sm">
            {value.charAt(0).toUpperCase() + value.slice(1)}
          </Badge>
        )
      },
    },
    {
      key: 'dueDate',
      label: 'Due Date',
      width: '13%',
      sortable: true,
      render: (value) => {
        const date = new Date(value)
        return date.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        })
      },
    },
    {
      key: 'progress',
      label: 'Progress',
      width: '10%',
      render: (value) => (
        <div className="flex items-center gap-md">
          <div className="w-12 bg-neutral-200 rounded-full h-2">
            <div
              className="h-2 rounded-full bg-primary-500"
              style={{ width: `${value}%` }}
            />
          </div>
          <span className="text-xs font-medium text-neutral-600">{value}%</span>
        </div>
      ),
    },
  ]

  const handleSort = (key: keyof Task) => {
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  const sortedData = [...mockData].sort((a, b) => {
    const aValue = a[sortKey]
    const bValue = b[sortKey]

    if (typeof aValue === 'string') {
      return sortDir === 'asc'
        ? aValue.localeCompare(String(bValue))
        : String(bValue).localeCompare(aValue)
    }

    if (typeof aValue === 'number') {
      return sortDir === 'asc'
        ? (aValue as number) - (bValue as number)
        : (bValue as number) - (aValue as number)
    }

    return 0
  })

  return (
    <PageContainer
      title="Table View"
      description="View all tasks in a structured table format"
      action={<Button icon={<Plus className="w-4 h-4" />}>New Task</Button>}
    >
      <Card noPadding>
        <Table
          data={sortedData}
          columns={columns}
          onSort={handleSort}
          sortKey={sortKey}
          sortDir={sortDir}
        />
      </Card>
    </PageContainer>
  )
}
