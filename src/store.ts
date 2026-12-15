import { useSyncExternalStore } from 'react'
import type { Resource } from './data/types'

export interface Task {
  id: string
  title: string
  done: boolean
  minutes?: number
  topicId?: string
  source?: 'plan' | 'user'
}

export type Theme = 'system' | 'light' | 'dark'
export type Track = 'general' | 'eval' | 'safety'

export interface AppState {
  version: 1
  topics: Record<string, { done: boolean; doneAt?: string }>
  notes: Record<string, string>
  links: Record<string, Resource[]>
  chapters: Record<string, boolean>
  tasks: Record<string, Task[]>
  filledWeeks: string[]
  settings: { theme: Theme; dsaDaily: boolean; track: Track; showGuide: boolean }
}

const KEY = 'gradient-prep:v1'

export const initialState = (): AppState => ({
  version: 1,
  topics: {},
  notes: {},
  links: {},
  chapters: {},
  tasks: {},
  filledWeeks: [],
  settings: { theme: 'system', dsaDaily: true, track: 'general', showGuide: true },
})

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return initialState()
    const parsed = JSON.parse(raw) as Partial<AppState>
    return { ...initialState(), ...parsed, settings: { ...initialState().settings, ...(parsed.settings ?? {}) } }
  } catch {
    return initialState()
  }
}

let state: AppState = load()
const listeners = new Set<() => void>()
let saveTimer: number | undefined

function persist() {
  window.clearTimeout(saveTimer)
  saveTimer = window.setTimeout(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* storage full or blocked: keep working in memory */
    }
  }, 120)
}

function emit() {
  listeners.forEach((l) => l())
}

export function setState(fn: (s: AppState) => AppState) {
  state = fn(state)
  persist()
  emit()
}

export function getState() {
  return state
}

export function useStore<T>(selector: (s: AppState) => T): T {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => selector(state),
  )
}

// Keep tabs in sync
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) {
      state = load()
      emit()
    }
  })
}

export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4)

/* ---------- actions ---------- */

export function toggleTopic(id: string) {
  setState((s) => {
    const done = !s.topics[id]?.done
    return { ...s, topics: { ...s.topics, [id]: { done, doneAt: done ? new Date().toISOString() : undefined } } }
  })
}

export function setNote(id: string, text: string) {
  setState((s) => ({ ...s, notes: { ...s.notes, [id]: text } }))
}

export function addLink(topicId: string, link: Resource) {
  setState((s) => ({ ...s, links: { ...s.links, [topicId]: [...(s.links[topicId] ?? []), link] } }))
}

export function removeLink(topicId: string, url: string) {
  setState((s) => ({ ...s, links: { ...s.links, [topicId]: (s.links[topicId] ?? []).filter((l) => l.url !== url) } }))
}

export function toggleChapter(id: string) {
  setState((s) => ({ ...s, chapters: { ...s.chapters, [id]: !s.chapters[id] } }))
}

export function addTask(date: string, task: Omit<Task, 'id' | 'done'> & { done?: boolean }) {
  setState((s) => ({
    ...s,
    tasks: { ...s.tasks, [date]: [...(s.tasks[date] ?? []), { id: uid(), done: false, ...task }] },
  }))
}

export function updateTask(date: string, id: string, patch: Partial<Task>) {
  setState((s) => ({
    ...s,
    tasks: { ...s.tasks, [date]: (s.tasks[date] ?? []).map((t) => (t.id === id ? { ...t, ...patch } : t)) },
  }))
}

export function deleteTask(date: string, id: string) {
  setState((s) => ({ ...s, tasks: { ...s.tasks, [date]: (s.tasks[date] ?? []).filter((t) => t.id !== id) } }))
}

export function moveTask(from: string, to: string, id: string) {
  setState((s) => {
    const task = (s.tasks[from] ?? []).find((t) => t.id === id)
    if (!task) return s
    return {
      ...s,
      tasks: {
        ...s.tasks,
        [from]: (s.tasks[from] ?? []).filter((t) => t.id !== id),
        [to]: [...(s.tasks[to] ?? []), task],
      },
    }
  })
}

export function setSettings(patch: Partial<AppState['settings']>) {
  setState((s) => ({ ...s, settings: { ...s.settings, ...patch } }))
}

export function resetEverything() {
  try {
    localStorage.removeItem(KEY)
  } catch {
    /* ignore */
  }
  window.clearTimeout(saveTimer)
  state = initialState()
  emit()
}

export function exportData(): string {
  return JSON.stringify({ app: 'gradient-prep', exportedAt: new Date().toISOString(), state }, null, 2)
}

export function importData(json: string): string | null {
  try {
    const parsed = JSON.parse(json)
    const incoming = (parsed?.state ?? parsed) as Partial<AppState>
    if (!incoming || typeof incoming !== 'object' || incoming.version !== 1) {
      return 'This file is not a Gradient backup.'
    }
    setState(() => ({ ...initialState(), ...incoming, settings: { ...initialState().settings, ...(incoming.settings ?? {}) } }))
    return null
  } catch {
    return 'The file could not be read as JSON.'
  }
}

export function storageBytes(): number {
  try {
    return (localStorage.getItem(KEY) ?? '').length
  } catch {
    return 0
  }
}
