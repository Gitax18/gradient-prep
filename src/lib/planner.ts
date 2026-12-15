import { PLAN_MONTHS, PLAN_WEEKS } from '../data/plan'
import { STAGES, stageTopics } from '../data/roadmap'
import { SAFETY_INTERVIEW, SAFETY_STAGES } from '../data/tracks/safety'
import { SUBJECTS } from '../data/subjects'
import { addTask, getState, setState, type Task } from '../store'
import { fromISO, inRange, todayISO, weekDays } from './date'

const sprint = SUBJECTS.find((s) => s.id === 'sprint')!

type Draft = Omit<Task, 'id' | 'done'>

/** Eval-plan tasks for one calendar day. */
function evalPlanForDay(iso: string): Draft[] {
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
  return out
}

/** Safety sprint: each topic of the day, plus the day's output. */
function safetyPlanForDay(day: string): Draft[] {
  if (day === SAFETY_INTERVIEW) return [{ title: 'AI safety interview: revise your one-page sheet, then rest', minutes: 60, source: 'plan' }]
  const stage = SAFETY_STAGES.find((s) => s.date === day)
  if (!stage) return []
  const tag = stage.title.split(' · ')[0]
  return [
    ...stageTopics(stage).map((t) => ({ title: `${tag} · ${t.title}`, minutes: 90, topicId: t.id, source: 'plan' as const })),
    { title: `${tag} · Output: ${stage.build}`, minutes: 120, source: 'plan' as const },
  ]
}

/** The next unfinished roadmap topics, in stage order, that are not already planned. */
export function nextRoadmapTopics(n: number) {
  const { topics, tasks } = getState()
  const planned = new Set(Object.values(tasks).flatMap((l) => l.filter((t) => !t.done && t.topicId).map((t) => t.topicId!)))
  const out = []
  for (const stage of STAGES) {
    for (const t of stageTopics(stage)) {
      if (topics[t.id]?.done || planned.has(t.id)) continue
      out.push({ topic: t, stage })
      if (out.length >= n) return out
    }
  }
  return out
}

/** Adds plan tasks for today and later days of the week, skipping any that already exist. Returns count added. */
export function fillWeekFromPlan(weekStartISO: string): number {
  const { tasks, settings } = getState()
  const today = todayISO()
  const days = weekDays(weekStartISO).filter((d) => d >= today)
  let added = 0

  const general = settings.track === 'general'
  const weekdays = days.filter((d) => (fromISO(d).getDay() + 6) % 7 < 5)
  const queue = general ? nextRoadmapTopics(weekdays.length) : []
  const buildStage = queue[0]?.stage ?? STAGES[STAGES.length - 1]

  for (const day of days) {
    const dow = (fromISO(day).getDay() + 6) % 7
    const existing = new Set((tasks[day] ?? []).map((t) => t.title))
    let drafts: Draft[]
    if (general) {
      drafts = []
      if (dow < 5) {
        const next = queue.shift()
        if (next) drafts.push({ title: next.topic.title, minutes: 120, topicId: next.topic.id, source: 'plan' })
      } else if (dow === 5) {
        drafts.push({ title: `Build: ${buildStage.build}`, minutes: 240, source: 'plan' })
      } else {
        drafts.push({ title: 'Weekly review: update progress, plan next week', minutes: 45, source: 'plan' })
      }
    } else if (settings.track === 'safety') {
      drafts = safetyPlanForDay(day)
    } else {
      drafts = evalPlanForDay(day)
    }
    if (settings.dsaDaily && day !== '2026-12-28') drafts.push({ title: 'DSA in Python', minutes: 60, source: 'plan' })

    for (const draft of drafts) {
      if (existing.has(draft.title)) continue
      addTask(day, draft)
      added++
    }
  }
  setState((s) => ({ ...s, filledWeeks: Array.from(new Set([...s.filledWeeks, weekStartISO])) }))
  return added
}
