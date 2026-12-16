import { CalendarPlus, ChevronLeft, ChevronRight } from 'lucide-react'
import { HOME, PageBar } from '../components/nav'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { fmtMinutes, TaskList } from '../components/TaskList'
import { toast } from '../components/ui'
import { PLAN_MONTHS, PLAN_WEEKS } from '../data/plan'
import { SUBJECTS } from '../data/subjects'
import { addDays, fmtDay, fmtDow, inRange, todayISO, weekDays, weekStart } from '../lib/date'
import { fillWeekFromPlan } from '../lib/planner'
import { useStore, type Task } from '../store'
import { SAFETY_STAGES } from '../data/tracks/safety'

const sprint = SUBJECTS.find((s) => s.id === 'sprint')!

function weekFocus(start: string, track: string): string | null {
  if (track === 'general') return null
  const end = addDays(start, 6)
  if (track === 'safety') return start <= '2026-12-28' && end >= '2026-12-16' ? 'AI safety sprint, interview on Mon 28 Dec' : null
  if (start <= '2026-12-28' && end >= '2026-12-16') return 'Eval interview sprint, interview on Mon 28 Dec'
  const w = PLAN_WEEKS.find((x) => inRange(start, x.start, x.end) || inRange(end, x.start, x.end))
  if (w) return `${w.label}: ${w.deliverable}`
  const m = PLAN_MONTHS.find((x) => inRange(start, x.start, x.end))
  return m ? `${m.label} block` : null
}

function useIsWide() {
  const query = '(min-width: 900px)'
  const [wide, setWide] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setWide(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return wide
}

const EMPTY: Task[] = []

export default function Week() {
  const today = todayISO()
  const [params, setParams] = useSearchParams()
  const start = weekStart(params.get('w') ?? today)
  const days = weekDays(start)
  const tasks = useStore((s) => s.tasks)
  const track = useStore((s) => s.settings.track)
  const wide = useIsWide()
  const [picked, setPicked] = useState<string | null>(null)
  const selected = picked && days.includes(picked) ? picked : days.includes(today) ? today : days[0]

  const all = days.flatMap((d) => tasks[d] ?? EMPTY)
  const planned = all.reduce((a, t) => a + (t.minutes ?? 0), 0)
  const doneMinutes = all.filter((t) => t.done).reduce((a, t) => a + (t.minutes ?? 0), 0)
  const doneCount = all.filter((t) => t.done).length
  const focus = weekFocus(start, track)

  const go = (iso: string) => {
    setPicked(null)
    setParams({ w: iso })
  }

  return (
    <div className="page">
      <PageBar crumbs={[HOME, { label: 'Week' }]} />
      <header className="page-head">
        <h1>Week</h1>
        <p className="muted small" style={{ maxWidth: '62ch' }}>
          Your planner for the week. Fill it from your main plan in one tap, then add, move or delete tasks. Tasks linked to a topic open that topic.
        </p>
      </header>

      <div className="week-bar">
        <button className="btn icon" aria-label="Previous week" onClick={() => go(addDays(start, -7))}>
          <ChevronLeft size={18} />
        </button>
        <span className="range">
          {fmtDay(days[0])} – {fmtDay(days[6])}
        </span>
        <button className="btn icon" aria-label="Next week" onClick={() => go(addDays(start, 7))}>
          <ChevronRight size={18} />
        </button>
        {!days.includes(today) && (
          <button className="btn small-btn" onClick={() => go(today)}>
            This week
          </button>
        )}
      </div>

      <div className="week-summary">
        {focus && <p className="small" style={{ fontWeight: 600 }}>{focus}</p>}
        <div className="stats">
          <div className="stat">
            <b>{fmtMinutes(planned) || '0 h'}</b>
            <span className="tiny muted">planned</span>
          </div>
          <div className="stat">
            <b>{fmtMinutes(doneMinutes) || '0 h'}</b>
            <span className="tiny muted">done</span>
          </div>
          <div className="stat">
            <b>
              {doneCount}/{all.length}
            </b>
            <span className="tiny muted">tasks</span>
          </div>
        </div>
        <button
          className="btn primary"
          onClick={() => {
            const n = fillWeekFromPlan(start)
            toast(n ? `Added ${n} tasks` : 'Nothing new to add for the rest of this week')
          }}
        >
          <CalendarPlus size={16} /> {track === 'general' ? 'Add next roadmap topics' : track === 'safety' ? 'Add the safety sprint’s tasks' : 'Add the eval plan’s tasks'}
        </button>
      </div>

      {wide ? (
        <div className="days">
          {days.map((d) => (
            <DayBlock key={d} date={d} today={today} />
          ))}
        </div>
      ) : (
        <>
          <div className="daypicker" role="tablist" aria-label="Day">
            {days.map((d) => {
              const list = tasks[d] ?? EMPTY
              const left = list.filter((t) => !t.done).length
              return (
                <button
                  key={d}
                  role="tab"
                  aria-selected={d === selected}
                  className={`${d === today ? 'is-today' : ''}${list.length && !left ? ' all-done' : ''}`}
                  onClick={() => setPicked(d)}
                >
                  <span className="dp-dow">{fmtDow(d)}</span>
                  <span className="dp-date">{Number(d.slice(8))}</span>
                  <span className="dp-dots" aria-label={`${left} tasks left`}>
                    {left > 0 ? Array.from({ length: Math.min(left, 4) }, (_, i) => <i key={i} />) : list.length ? '✓' : ''}
                  </span>
                </button>
              )
            })}
          </div>
          <DayBlock date={selected} today={today} />
        </>
      )}
    </div>
  )
}

function DayBlock({ date, today }: { date: string; today: string }) {
  const list = useStore((s) => s.tasks[date] ?? EMPTY)
  const mins = list.reduce((a, t) => a + (t.minutes ?? 0), 0)
  const track = useStore((s) => s.settings.track)
  const sprintDay = track === 'safety' ? SAFETY_STAGES.find((s) => s.date === date) : track === 'eval' ? sprint.topics.find((t) => t.date === date) : undefined
  return (
    <section className={`day${date === today ? ' today' : ''}`} aria-label={`${fmtDow(date)} ${fmtDay(date)}`}>
      <div className="day-label">
        <div className="dow">{fmtDow(date)}</div>
        <div className="small muted">{fmtDay(date)}</div>
        {mins > 0 && <div className="tiny muted">{fmtMinutes(mins)}</div>}
        {date === today && <span className="today-tag">Today</span>}
        {sprintDay && date !== today && <span className="tiny muted">{sprintDay.title.split(' · ')[0]}</span>}
      </div>
      <TaskList date={date} compact />
    </section>
  )
}
