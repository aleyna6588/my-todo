import type { Task } from '../types'

const KEY = 'todo-app.tasks'

export function loadTasks(): Task[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(data) ? (data as Task[]) : []
  } catch {
    return []
  }
}

export function saveTasks(tasks: Task[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(tasks))
  } catch (error) {
    console.error('Could not save tasks', error)
  }
}
