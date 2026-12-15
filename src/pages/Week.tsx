import { CalendarPlus, ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { fmtMinutes, TaskList } from '../components/TaskList'
import { toast } from '../components/ui'
import { PLAN_MONTHS, PLAN_WEEKS } from '../data/plan'
import { SUBJECTS } from '../data/subjects'
import { addDays, fmtDay, fmtDow, inRange, todayISO, weekDays, weekStart } from '../lib/date'
import { fillWeekFromPlan } from '../lib/planner'
import { useStore } from '../store'

const sprint = SUBJECTS.find((s) => s.id === 'sprint')!

function weekFocus(start: string): string | null {
  const end = addDays(start, 6)
  if (start <= '2026-12-28' && end >= '2026-12-16') return 'Eval interview sprint · interview Mon 28 Dec'
  const w = PLAN_WEEKS.find((x) => inRange(start, x.start, x.end) || inRange(end, x.start, x.end))
  if (w) return `${w.label} · ${w.deliverable}`
  const m = PLAN_MONTHS.find((x) => inRange(start, x.start, x.end))
  return m ? `${m.label} block` : null
}

export default function Week() {
  const today = todayISO()
  const [params, setParams] = useSearchParams()
  const start = weekStart(params.get('w') ?? today)
  const days = weekDays(start)
  const tasks = useStore((s) => s.tasks)

  const all = days.flatMap((d) => tasks[d] ?? [])
  const planned = all.reduce((a, t) => a + (t.minutes ?? 0), 0)
  const doneMinutes = all.filter((t) => t.done).reduce((a, t) => a + (t.minutes ?? 0), 0)
  const doneCount = all.filter((t) => t.done).length
  const focus = weekFocus(start)

  useEffect(() => {
    if (days.includes(today)) document.getElementById(`day-${today}`)?.scrollIntoView({ block: 'center' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start])

  const go = (iso: string) => setParams({ w: iso })

  return (
    <div className="page">
      <header className="page-head">
        <h1>Week plan</h1>
        <p className="muted">Plan each day, tick tasks off, and push anything unfinished to the next day.</p>
      </header>

      <div className="week-bar">
        <span className="range">
          {fmtDay(days[0])} – {fmtDay(days[6])}
        </span>
        <button className="btn icon" aria-label="Previous week" onClick={() => go(addDays(start, -7))}>
          <ChevronLeft size={18} />
        </button>
        <button className="btn" onClick={() => go(today)} disabled={days.includes(today)}>
          This week
        </button>
        <button className="btn icon" aria-label="Next week" onClick={() => go(addDays(start, 7))}>
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {focus && <p style={{ fontWeight: 600 }}>{focus}</p>}
        <div className="stats">
          <div className="stat">
            <b>{fmtMinutes(planned) || '0 h'}</b>
            <span className="small muted">planned</span>
          </div>
          <div className="stat">
            <b>{fmtMinutes(doneMinutes) || '0 h'}</b>
            <span className="small muted">done</span>
          </div>
          <div className="stat">
            <b>
              {doneCount}/{all.length}
            </b>
            <span className="small muted">tasks</span>
          </div>
        </div>
        <div>
          <button
            className="btn primary"
            onClick={() => {
              const n = fillWeekFromPlan(start)
              toast(n ? `Added ${n} roadmap tasks` : 'This week already has the roadmap tasks')
            }}
          >
            <CalendarPlus size={16} /> Fill from the roadmap
          </button>
        </div>
      </div>

      <div className="days">
        {days.map((d) => {
          const list = tasks[d] ?? []
          const mins = list.reduce((a, t) => a + (t.minutes ?? 0), 0)
          const sprintDay = sprint.topics.find((t) => t.date === d)
          return (
            <section key={d} id={`day-${d}`} className={`day${d === today ? ' today' : ''}`} aria-label={`${fmtDow(d)} ${fmtDay(d)}`}>
              <div className="day-label">
                <div className="dow">{fmtDow(d)}</div>
                <div className="small muted">{fmtDay(d)}</div>
                {mins > 0 && <div className="tiny muted">{fmtMinutes(mins)}</div>}
                {d === today && <span className="today-tag">Today</span>}
                {sprintDay && d !== today && <span className="tiny muted">{sprintDay.title.split(' · ')[0]}</span>}
              </div>
              <TaskList date={d} compact />
            </section>
          )
        })}
      </div>
    </div>
  )
}
