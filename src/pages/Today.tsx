import { CalendarPlus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SubjectWidget } from '../components/SubjectWidget'
import { TaskList } from '../components/TaskList'
import { Check, toast } from '../components/ui'
import { MILESTONES, PHASES } from '../data/plan'
import { SUBJECTS } from '../data/subjects'
import { daysBetween, fmtDay, fmtDow, fmtLong, inRange, todayISO, weekStart } from '../lib/date'
import { fillWeekFromPlan } from '../lib/planner'
import { toggleTopic, useStore } from '../store'

const sprint = SUBJECTS.find((s) => s.id === 'sprint')!
const INTERVIEW = '2026-12-28'
const BROAD = new Set(['roles', 'projects', 'evals'])

export function currentFocusIds(today: string) {
  return SUBJECTS.filter((s) => !BROAD.has(s.id) && inRange(today, s.start, s.end)).map((s) => s.id)
}

export default function Today() {
  const today = todayISO()
  const topics = useStore((s) => s.topics)
  const hasTasks = useStore((s) => (s.tasks[today] ?? []).length > 0)

  const sprintIndex = sprint.topics.findIndex((t) => t.date === today)
  const sprintDay = sprintIndex >= 0 ? sprint.topics[sprintIndex] : undefined
  const phase = PHASES.find((p) => inRange(today, p.start, p.end)) ?? PHASES.find((p) => p.start > today)
  const nextMilestone = MILESTONES.find((m) => m.date >= today)
  const focusIds = currentFocusIds(today)
  const ordered = [...SUBJECTS].sort((a, b) => Number(focusIds.includes(b.id)) - Number(focusIds.includes(a.id)))
  const showStrip = today <= '2026-12-31'

  return (
    <div className="page">
      <section className="hero">
        {sprintDay ? (
          <>
            <p className="eyebrow">
              {fmtLong(today)} · Sprint day {sprintIndex + 1} of 12 · {daysBetween(today, INTERVIEW)} days to the eval interview
            </p>
            <h1>{sprintDay.title.replace(/^D\d+ · /, '')}</h1>
            <p className="detail">{sprintDay.detail}</p>
            <div className="output-row">
              <Check on={!!topics[sprintDay.id]?.done} onClick={() => toggleTopic(sprintDay.id)} label="Mark today's output done" />
              <div>
                <div className="small muted">Output by night</div>
                <div style={{ fontWeight: 600 }}>{sprintDay.output}</div>
              </div>
            </div>
            <div className="hero-actions">
              <Link className="btn primary" to={`/s/sprint?topic=${sprintDay.id}`}>
                Open today's resources
              </Link>
              <Link className="btn" to="/s/sprint">
                Answer frame and question bank
              </Link>
            </div>
          </>
        ) : today === INTERVIEW ? (
          <>
            <p className="eyebrow">{fmtLong(today)}</p>
            <h1>Interview day.</h1>
            <p className="detail">Skim the answer frame once, then stop studying. Write down every question you are asked tonight.</p>
            <div className="hero-actions">
              <Link className="btn primary" to="/s/sprint">
                Open the answer frame
              </Link>
            </div>
          </>
        ) : (
          <>
            <p className="eyebrow">
              {fmtLong(today)}
              {phase && ` · ${fmtDay(phase.start)} – ${fmtDay(phase.end)}`}
            </p>
            <h1>{phase ? phase.title : 'Keep the streak going'}</h1>
            {phase && <p className="detail">{phase.line}</p>}
          </>
        )}
      </section>

      {showStrip && (
        <section className="section" aria-label="Sprint days">
          <div className="strip">
            {sprint.topics.map((t, i) => {
              const isToday = t.date === today
              const done = !!topics[t.id]?.done
              return (
                <Link
                  key={t.id}
                  to={`/s/sprint?topic=${t.id}`}
                  className={isToday ? 'today' : done ? 'done' : ''}
                  aria-label={`Day ${i + 1}, ${fmtDay(t.date!)}${done ? ', done' : ''}`}
                >
                  <span>{fmtDow(t.date!)}</span>
                  <b>D{i + 1}</b>
                </Link>
              )
            })}
            <Link to="/s/sprint" className={`goal${today === INTERVIEW ? ' today' : ''}`} aria-label="Interview on 28 December">
              <span>Mon</span>
              <b>28</b>
            </Link>
          </div>
        </section>
      )}

      <section className="section">
        <div className="section-head">
          <h2>Today's plan</h2>
          <Link to="/week" className="small">
            Open the week
          </Link>
        </div>
        {!hasTasks && (
          <div className="empty">
            <p>Nothing planned for today yet. Fill this week with the roadmap's tasks, then adjust them.</p>
            <button
              className="btn primary"
              onClick={() => {
                const n = fillWeekFromPlan(weekStart(today))
                toast(n ? `Added ${n} tasks to this week` : 'This week already has the roadmap tasks')
              }}
            >
              <CalendarPlus size={16} /> Fill this week from the roadmap
            </button>
          </div>
        )}
        <TaskList date={today} />
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Subjects</h2>
          <Link to="/subjects" className="small">
            Search all topics
          </Link>
        </div>
        <div className="widgets">
          {ordered.map((s) => (
            <SubjectWidget key={s.id} subject={s} focus={focusIds.includes(s.id)} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Deadlines</h2>
        <div className="deadlines">
          {MILESTONES.map((m) => {
            const d = daysBetween(today, m.date)
            return (
              <div key={m.id} className={`deadline${d < 0 ? ' past' : ''}`}>
                <div className="days">{d < 0 ? 'Done' : d === 0 ? 'Today' : `${d} days`}</div>
                <div className="small">{m.title}</div>
                <div className="tiny muted">{fmtLong(m.date)}{m.approx ? ' (approx.)' : ''}</div>
              </div>
            )
          })}
        </div>
        {nextMilestone && <span className="sr-only">Next: {nextMilestone.title}</span>}
      </section>
    </div>
  )
}
