import { PLAN_MONTHS, PLAN_WEEKS } from '../data/plan'
import { SUBJECTS } from '../data/subjects'
import { addTask, getState, setState, type Task } from '../store'
import { fromISO, inRange, todayISO, weekDays } from './date'

const sprint = SUBJECTS.find((s) => s.id === 'sprint')!

type Draft = Omit<Task, 'id' | 'done'>

/** Roadmap tasks for one calendar day. */
export function planForDay(iso: string, dsaDaily: boolean): Draft[] {
  const out: Draft[] = []
  const dow = (fromISO(iso).getDay() + 6) % 7 // 0 = Monday

  const sprintDay = sprint.topics.find((t) => t.date === iso)
  if (sprintDay) {
    out.push({ title: sprintDay.title, minutes: 300, topicId: sprintDay.id, source: 'plan' })
    if (sprintDay.output) out.push({ title: `Output: ${sprintDay.output}`, minutes: 120, topicId: sprintDay.id, source: 'plan' })
  } else if (iso === '2026-12-28') {
    out.push({ title: 'AI evaluation engineer interview', source: 'plan' })
    out.push({ title: 'Write down every question you were asked', minutes: 30, source: 'plan' })
  } else {
    const week = PLAN_WEEKS.find((w) => inRange(iso, w.start, w.end))
    const month = week ? undefined : PLAN_MONTHS.find((m) => inRange(iso, m.start, m.end))
    const focus = week?.focus ?? month?.focus
    if (focus) {
      if (dow < 5) out.push({ title: focus[dow % focus.length], minutes: 120, source: 'plan' })
      else if (dow === 5) out.push({ title: week ? `Ship: ${week.deliverable}` : 'Project work', minutes: 240, source: 'plan' })
      else out.push({ title: 'Weekly review: update statuses, plan next week', minutes: 45, source: 'plan' })
    }
  }

  if (dsaDaily && iso !== '2026-12-28') out.push({ title: 'DSA in Python', minutes: 60, source: 'plan' })
  return out
}

/** Adds roadmap tasks for today and later days of the week, skipping any that already exist. Returns count added. */
export function fillWeekFromPlan(weekStartISO: string): number {
  const { tasks, settings } = getState()
  let added = 0
  const today = todayISO()
  for (const day of weekDays(weekStartISO).filter((d) => d >= today)) {
    const existing = new Set((tasks[day] ?? []).map((t) => t.title))
    for (const draft of planForDay(day, settings.dsaDaily)) {
      if (existing.has(draft.title)) continue
      addTask(day, draft)
      added++
    }
  }
  setState((s) => ({ ...s, filledWeeks: Array.from(new Set([...s.filledWeeks, weekStartISO])) }))
  return added
}
