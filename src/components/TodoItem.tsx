import { useState, type FormEvent } from 'react'
import type { Task } from '../types'

interface Props {
  task: Task
  onToggle: (id: string) => void
  onEdit: (id: string, text: string) => void
  onDelete: (id: string) => void
}

export default function TodoItem({ task, onToggle, onEdit, onDelete }: Props) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(task.text)

  const startEditing = () => {
    setDraft(task.text)
    setIsEditing(true)
  }

  const handleSave = (event: FormEvent) => {
    event.preventDefault()
    if (!draft.trim()) return
    onEdit(task.id, draft.trim())
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <li className="todo-item">
        <form className="edit-form" onSubmit={handleSave}>
          <input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Escape' && setIsEditing(false)}
            aria-label="Edit task"
          />
          <button type="submit" className="primary">Save</button>
          <button type="button" onClick={() => setIsEditing(false)}>Cancel</button>
        </form>
      </li>
    )
  }

  return (
    <li className={task.completed ? 'todo-item done' : 'todo-item'}>
      <label>
        <input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} />
        <span>{task.text}</span>
      </label>
      <div className="actions">
        <button type="button" onClick={startEditing}>Edit</button>
        <button type="button" className="danger" onClick={() => onDelete(task.id)}>Delete</button>
      </div>
    </li>
  )
}
