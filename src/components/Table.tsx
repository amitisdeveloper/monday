import { ReactNode } from 'react'

export interface Column<T> {
  key: keyof T
  label: string
  width?: string
  sortable?: boolean
  render?: (value: any, item: T) => ReactNode
}

interface TableProps<T> {
  data: T[]
  columns: Column<T>[]
  onSort?: (key: keyof T) => void
  sortKey?: keyof T
  sortDir?: 'asc' | 'desc'
  striped?: boolean
  hoverable?: boolean
  compact?: boolean
}

export default function Table<T extends { id: string | number }>({
  data,
  columns,
  onSort,
  sortKey,
  sortDir = 'asc',
  striped = true,
  hoverable = true,
  compact = false,
}: TableProps<T>) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-neutral-200 bg-neutral-50">
            {columns.map((column) => (
              <th
                key={String(column.key)}
                className={`text-left text-xs font-semibold text-neutral-700 uppercase tracking-wider ${
                  compact ? 'px-md py-sm' : 'px-lg py-md'
                }`}
                style={{ width: column.width }}
              >
                {column.sortable ? (
                  <button
                    onClick={() => onSort?.(column.key)}
                    className="flex items-center gap-sm hover:text-neutral-900 transition-colors"
                  >
                    {column.label}
                    {sortKey === column.key && (
                      <span className="text-primary-600">
                        {sortDir === 'asc' ? '↑' : '↓'}
                      </span>
                    )}
                  </button>
                ) : (
                  column.label
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr
              key={item.id}
              className={`border-b border-neutral-200 transition-colors ${
                striped && index % 2 === 0 ? 'bg-neutral-50' : 'bg-white'
              } ${hoverable ? 'hover:bg-neutral-100' : ''}`}
            >
              {columns.map((column) => (
                <td
                  key={String(column.key)}
                  className={`${compact ? 'px-md py-sm' : 'px-lg py-md'}`}
                >
                  {column.render
                    ? column.render(item[column.key], item)
                    : String(item[column.key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {data.length === 0 && (
        <div className="text-center py-2xl text-neutral-500">
          <p>No data available</p>
        </div>
      )}
    </div>
  )
}
