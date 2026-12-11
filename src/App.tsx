import { useState } from 'react'
import Emblem from './components/Emblem'
import FilterBar from './components/FilterBar'
import Fireflies from './components/Fireflies'
import Scene from './components/Scene'
import ThemeToggle from './components/ThemeToggle'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import { useTasks } from './hooks/useTasks'
import { useTheme } from './hooks/useTheme'
import type { Filter } from './types'

export default function App() {
  const { tasks, addTask, toggleTask, editTask, deleteTask } = useTasks()
  const { theme, toggleTheme } = useTheme()
  const [filter, setFilter] = useState<Filter>('all')

  const completed = tasks.filter((t) => t.completed)
  const pending = tasks.filter((t) => !t.completed)
  const visible = { all: tasks, completed, pending }[filter]
  const progress = tasks.length ? Math.round((completed.length / tasks.length) * 100) : 0

  return (
    <>
      <Scene />
      <Fireflies />
      <main className="app">
        <aside>
          <header>
            <Emblem />
            <h1>Quest Log</h1>
            <p>A to-do list for brave days</p>
          </header>
          <FilterBar
            filter={filter}
            counts={{ all: tasks.length, completed: completed.length, pending: pending.length }}
            onChange={setFilter}
          />
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </aside>

        <div className="board">
          <section className="stats" aria-label="Progress">
            <div className="stat"><strong>{pending.length}</strong><span>Open quests</span></div>
            <div className="stat"><strong>{completed.length}</strong><span>Conquered</span></div>
            <div className="stat"><strong>{progress}%</strong><span>Journey</span></div>
          </section>
          <progress value={progress} max={100} aria-label="Tasks completed" />

          <section className="panel">
            <h2>Current quests</h2>
            <TodoForm onAdd={addTask} />
            <TodoList
              tasks={visible}
              filter={filter}
              onToggle={toggleTask}
              onEdit={editTask}
              onDelete={deleteTask}
            />
          </section>
        </div>
      </main>
    </>
  )
}
