import { Plus } from 'lucide-react'
import Button from '../components/Button'
import PageContainer from '../components/PageContainer'
import Board from '../components/Board'

interface TaskItem {
  id: number
  title: string
  status: 'not_started' | 'in_progress' | 'completed'
  assignee: string
  dueDate: string
  priority: 'low' | 'medium' | 'high'
}

export default function BoardView() {
  const initialTasks: TaskItem[] = [
    {
      id: 1,
      title: 'Setup project repository',
      status: 'not_started',
      assignee: 'Alice Johnson',
      dueDate: 'Dec 20',
      priority: 'high',
    },
    {
      id: 2,
      title: 'Create design mockups',
      status: 'not_started',
      assignee: 'Carol Davis',
      dueDate: 'Dec 22',
      priority: 'medium',
    },
    {
      id: 3,
      title: 'Frontend development',
      status: 'in_progress',
      assignee: 'Bob Smith',
      dueDate: 'Dec 25',
      priority: 'high',
    },
    {
      id: 4,
      title: 'API integration',
      status: 'in_progress',
      assignee: 'David Wilson',
      dueDate: 'Dec 24',
      priority: 'medium',
    },
    {
      id: 5,
      title: 'Database design',
      status: 'in_progress',
      assignee: 'Bob Smith',
      dueDate: 'Dec 23',
      priority: 'high',
    },
    {
      id: 6,
      title: 'Project kickoff meeting',
      status: 'completed',
      assignee: 'Alice Johnson',
      dueDate: 'Dec 15',
      priority: 'high',
    },
    {
      id: 7,
      title: 'Requirements gathering',
      status: 'completed',
      assignee: 'Alice Johnson',
      dueDate: 'Dec 18',
      priority: 'medium',
    },
    {
      id: 8,
      title: 'Stakeholder approval',
      status: 'completed',
      assignee: 'Alice Johnson',
      dueDate: 'Dec 19',
      priority: 'high',
    },
  ]

  const columns = [
    { key: 'not_started', label: 'Not Started', color: 'neutral' },
    { key: 'in_progress', label: 'In Progress', color: 'info' },
    { key: 'completed', label: 'Completed', color: 'success' },
  ]

  return (
    <PageContainer
      title="Board View"
      description="Organize and track tasks across different statuses"
      action={<Button icon={<Plus className="w-4 h-4" />}>New Task</Button>}
    >
      <Board initialTasks={initialTasks} columns={columns} />
    </PageContainer>
  )
}
