import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import Badge from '../components/Badge'
import PageContainer from '../components/PageContainer'

export default function CalendarView() {
  const [currentDate, setCurrentDate] = useState(new Date(2024, 11, 1))

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const events: Record<number, Array<{ title: string; color: string }>> = {
    5: [{ title: 'Project Kickoff', color: 'primary' }],
    10: [{ title: 'Design Review', color: 'info' }],
    12: [{ title: 'Sprint Planning', color: 'success' }],
    15: [
      { title: 'Team Meeting', color: 'primary' },
      { title: 'Client Call', color: 'warning' },
    ],
    20: [{ title: 'Deadline', color: 'danger' }],
    25: [{ title: 'Holiday', color: 'neutral' }],
  }

  const daysInMonth = getDaysInMonth(currentDate)
  const firstDay = getFirstDayOfMonth(currentDate)

  const days: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]

  const monthName = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
  }

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))
  }

  return (
    <PageContainer
      title="Calendar View"
      description="View and manage tasks with a calendar interface"
    >
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-lg">
        <div className="lg:col-span-3">
          <Card noPadding>
            <div className="p-lg border-b border-neutral-200">
              <div className="flex items-center justify-between">
                <h3 className="text-heading-4 text-neutral-900">{monthName}</h3>
                <div className="flex items-center gap-md">
                  <button
                    onClick={handlePrevMonth}
                    className="p-sm hover:bg-neutral-100 rounded-lg transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNextMonth}
                    className="p-sm hover:bg-neutral-100 rounded-lg transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="p-lg">
              <div className="grid grid-cols-7 gap-sm mb-lg">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div
                    key={day}
                    className="text-center font-semibold text-neutral-600 py-md"
                  >
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-sm">
                {days.map((day, index) => (
                  <div
                    key={index}
                    className={`min-h-24 rounded-lg border-2 p-md ${
                      day === null
                        ? 'bg-neutral-50 border-neutral-200'
                        : 'bg-white border-neutral-200 hover:border-primary-300 cursor-pointer'
                    }`}
                  >
                    {day && (
                      <div className="h-full flex flex-col">
                        <span className="font-semibold text-neutral-900 mb-sm">
                          {day}
                        </span>
                        <div className="space-y-xs flex-1 text-xs">
                          {events[day]?.map((event, idx) => (
                            <div
                              key={idx}
                              className={`px-sm py-xs rounded text-white truncate bg-${event.color}-500`}
                              title={event.title}
                            >
                              {event.title}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        <div>
          <Card
            header={<h3 className="text-heading-4 text-neutral-900">Upcoming Events</h3>}
          >
            <div className="space-y-md">
              {Object.entries(events).map(([day, dayEvents]) => (
                <div key={day} className="pb-md border-b border-neutral-200 last:border-0">
                  <p className="text-sm font-semibold text-neutral-900 mb-sm">
                    Dec {day}
                  </p>
                  <div className="space-y-sm">
                    {dayEvents.map((event, idx) => (
                      <Badge key={idx} variant={event.color as any} size="sm">
                        {event.title}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </PageContainer>
  )
}
