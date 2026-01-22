import Card from '../components/Card'
import Button from '../components/Button'
import PageContainer from '../components/PageContainer'
import { Plus } from 'lucide-react'

interface TimelineTask {
  id: number
  name: string
  start: number
  duration: number
  progress: number
  color: string
}

export default function TimelineView() {
  const tasks: TimelineTask[] = [
    { id: 1, name: 'Project Planning', start: 0, duration: 15, progress: 100, color: 'bg-success-500' },
    { id: 2, name: 'Design Phase', start: 10, duration: 20, progress: 80, color: 'bg-primary-500' },
    { id: 3, name: 'Frontend Development', start: 25, duration: 25, progress: 65, color: 'bg-info-500' },
    { id: 4, name: 'Backend Development', start: 22, duration: 28, progress: 50, color: 'bg-warning-500' },
    { id: 5, name: 'Testing & QA', start: 48, duration: 15, progress: 30, color: 'bg-primary-500' },
    { id: 6, name: 'Deployment Prep', start: 60, duration: 10, progress: 0, color: 'bg-neutral-400' },
  ]

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug']
  const daysInRange = 90

  return (
    <PageContainer
      title="Timeline View"
      description="Visualize project timeline and task dependencies"
      action={<Button icon={<Plus className="w-4 h-4" />}>New Task</Button>}
    >
      <Card noPadding>
        <div className="overflow-x-auto">
          <div className="min-w-max">
            <div className="flex sticky top-0 bg-neutral-50 border-b border-neutral-200 z-10">
              <div className="w-48 px-lg py-md flex-shrink-0 font-semibold text-neutral-900 border-r border-neutral-200">
                Task Name
              </div>
              <div className="flex-1 flex">
                {months.map((month, idx) => (
                  <div
                    key={month}
                    className="flex-1 px-md py-md text-center font-semibold text-neutral-700 border-r border-neutral-200 text-xs"
                    style={{ minWidth: '100px' }}
                  >
                    {month}
                  </div>
                ))}
              </div>
            </div>

            <div>
              {tasks.map((task, idx) => (
                <div
                  key={task.id}
                  className={`flex border-b border-neutral-200 ${
                    idx % 2 === 0 ? 'bg-white' : 'bg-neutral-50'
                  }`}
                >
                  <div className="w-48 px-lg py-md flex-shrink-0 border-r border-neutral-200">
                    <p className="font-medium text-neutral-900 text-sm">{task.name}</p>
                    <p className="text-xs text-neutral-500 mt-sm">{task.progress}% complete</p>
                  </div>

                  <div className="flex-1 flex items-center py-md relative">
                    {[...Array(Math.ceil(daysInRange / 30))].map((_, idx) => (
                      <div
                        key={idx}
                        className="flex-1 border-r border-neutral-200 relative"
                        style={{ minWidth: '100px', height: '60px' }}
                      >
                        <div className="absolute inset-0 opacity-5" />
                      </div>
                    ))}

                    <div
                      className={`absolute top-1/2 transform -translate-y-1/2 ${task.color} rounded h-8 flex items-center px-md`}
                      style={{
                        left: `calc(${(task.start / daysInRange) * 100}% + 12rem)`,
                        width: `calc(${(task.duration / daysInRange) * 100}% - 1rem)`,
                      }}
                    >
                      <div className="bg-white bg-opacity-30 rounded h-1 w-full relative">
                        <div
                          className="bg-white bg-opacity-60 h-1 rounded"
                          style={{ width: `${task.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      <Card className="mt-lg">
        <div className="space-y-md">
          <h3 className="text-heading-4 text-neutral-900">Legend</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-md">
            {[
              { label: 'Not Started', color: 'bg-neutral-400' },
              { label: 'In Progress', color: 'bg-info-500' },
              { label: 'In Progress', color: 'bg-primary-500' },
              { label: 'Completed', color: 'bg-success-500' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-md">
                <div className={`w-4 h-4 rounded ${item.color}`} />
                <span className="text-sm text-neutral-700">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </PageContainer>
  )
}
