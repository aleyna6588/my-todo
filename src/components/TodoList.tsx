import type { Filter, Task } from '../types'
import TodoItem from './TodoItem'

interface Props {
  tasks: Task[]
  filter: Filter
  onToggle: (id: string) => void
  onEdit: (id: string, text: string) => void
  onDelete: (id: string) => void
}

const EMPTY: Record<Filter, string> = {
  all: 'No tasks yet. Add your first one above.',
  completed: 'No completed tasks yet.',
  pending: 'Nothing pending. All done!',
}

export default function TodoList({ tasks, filter, ...handlers }: Props) {
  if (tasks.length === 0) return <p className="empty">{EMPTY[filter]}</p>

  return (
    <ul className="todo-list">
      {tasks.map((task) => (
        <TodoItem key={task.id} task={task} {...handlers} />
      ))}
    </ul>
  )
}
