import { useState, type FormEvent } from 'react'

interface Props {
  onAdd: (text: string) => void
}

export default function TodoForm({ onAdd }: Props) {
  const [text, setText] = useState('')

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!text.trim()) return
    onAdd(text.trim())
    setText('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a new quest..."
        aria-label="New task"
      />
      <button type="submit" className="primary" disabled={!text.trim()}>
        Add
      </button>
    </form>
  )
}
