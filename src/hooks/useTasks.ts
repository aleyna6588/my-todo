import { useEffect, useState } from 'react'
import type { Task } from '../types'
import { loadTasks, saveTasks } from '../utils/storage'

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks)

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  const addTask = (text: string) =>
    setTasks((prev) => [{ id: `${Date.now()}-${Math.random()}`, text, completed: false }, ...prev])

  const toggleTask = (id: string) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))

  const editTask = (id: string, text: string) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, text } : t)))

  const deleteTask = (id: string) => setTasks((prev) => prev.filter((t) => t.id !== id))

  return { tasks, addTask, toggleTask, editTask, deleteTask }
}
