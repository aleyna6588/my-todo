import type { Filter } from '../types'

interface Props {
  filter: Filter
  counts: Record<Filter, number>
  onChange: (filter: Filter) => void
}

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'completed', label: 'Completed' },
  { value: 'pending', label: 'Pending' },
]

export default function FilterBar({ filter, counts, onChange }: Props) {
  return (
    <div className="filters" role="group" aria-label="Filter tasks">
      {FILTERS.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          className={filter === value ? 'active' : ''}
          aria-pressed={filter === value}
          onClick={() => onChange(value)}
        >
          {label} <span>{counts[value]}</span>
        </button>
      ))}
    </div>
  )
}
