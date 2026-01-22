import { useState } from 'react'
import { Filter } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import Badge from '../components/Badge'
import PageContainer from '../components/PageContainer'
import Avatar from '../components/Avatar'

interface ActivityItem {
  id: string
  user: string
  action: string
  target: string
  type: 'create' | 'update' | 'delete' | 'comment' | 'status'
  timestamp: string
}

export default function ActivityLog() {
  const [filter, setFilter] = useState<'all' | 'create' | 'update' | 'delete' | 'comment' | 'status'>('all')

  const activities: ActivityItem[] = [
    {
      id: '1',
      user: 'Alice Johnson',
      action: 'created',
      target: 'Website Redesign project',
      type: 'create',
      timestamp: '2 minutes ago',
    },
    {
      id: '2',
      user: 'Bob Smith',
      action: 'updated',
      target: 'Frontend Development task',
      type: 'update',
      timestamp: '15 minutes ago',
    },
    {
      id: '3',
      user: 'Carol Davis',
      action: 'changed status to',
      target: 'Completed - API Integration',
      type: 'status',
      timestamp: '1 hour ago',
    },
    {
      id: '4',
      user: 'David Wilson',
      action: 'commented on',
      target: 'Design Review task',
      type: 'comment',
      timestamp: '2 hours ago',
    },
    {
      id: '5',
      user: 'Alice Johnson',
      action: 'assigned',
      target: 'Database Design to Bob Smith',
      type: 'update',
      timestamp: '3 hours ago',
    },
    {
      id: '6',
      user: 'Eve Martinez',
      action: 'created',
      target: 'Mobile App project',
      type: 'create',
      timestamp: '5 hours ago',
    },
    {
      id: '7',
      user: 'Frank Brown',
      action: 'deleted',
      target: 'Old Test Project',
      type: 'delete',
      timestamp: '1 day ago',
    },
    {
      id: '8',
      user: 'Carol Davis',
      action: 'commented on',
      target: 'Sprint Planning meeting',
      type: 'comment',
      timestamp: '2 days ago',
    },
  ]

  const filteredActivities =
    filter === 'all' ? activities : activities.filter((a) => a.type === filter)

  const typeColors = {
    create: 'success',
    update: 'info',
    delete: 'danger',
    comment: 'primary',
    status: 'warning',
  }

  const typeLabels = {
    create: 'Created',
    update: 'Updated',
    delete: 'Deleted',
    comment: 'Commented',
    status: 'Status Changed',
  }

  return (
    <PageContainer
      title="Activity Log"
      description="Track all changes and activities in your workspace"
    >
      <div className="space-y-lg">
        <Card>
          <div className="flex items-center gap-md flex-wrap">
            <Button variant="ghost" size="sm" icon={<Filter className="w-4 h-4" />}>
              Filter
            </Button>
            {['all', 'create', 'update', 'delete', 'comment', 'status'].map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type as typeof filter)}
                className={`px-md py-sm rounded-lg font-medium text-sm transition-colors ${
                  filter === type
                    ? 'bg-primary-100 text-primary-700'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                }`}
              >
                {type === 'all' ? 'All' : typeLabels[type as keyof typeof typeLabels]}
              </button>
            ))}
          </div>
        </Card>

        <div className="space-y-md">
          {filteredActivities.map((activity) => (
            <Card key={activity.id} className="hover:bg-neutral-50 transition-colors">
              <div className="flex gap-md">
                <Avatar name={activity.user} size="md" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-md">
                    <div>
                      <p className="text-sm font-semibold text-neutral-900">
                        {activity.user}
                        <span className="font-normal text-neutral-600 ml-sm">
                          {activity.action}
                        </span>
                      </p>
                      <p className="text-sm text-neutral-700 mt-sm">
                        <span className="font-medium">{activity.target}</span>
                      </p>
                    </div>
                    <div className="flex-shrink-0 text-right">
                      <Badge
                        variant={typeColors[activity.type] as any}
                        size="sm"
                      >
                        {typeLabels[activity.type]}
                      </Badge>
                    </div>
                  </div>
                  <p className="text-xs text-neutral-500 mt-md">
                    {activity.timestamp}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredActivities.length === 0 && (
          <Card>
            <div className="text-center py-2xl">
              <p className="text-neutral-500">No activities found</p>
            </div>
          </Card>
        )}

        <div className="flex justify-center">
          <Button variant="secondary" size="md">
            Load More
          </Button>
        </div>
      </div>
    </PageContainer>
  )
}
