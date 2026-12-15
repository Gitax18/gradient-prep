import { CalendarPlus } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { StageLedger, SubjectLedger } from '../components/lists'
import { TrackSwitch } from '../components/nav'
import { TaskList } from '../components/TaskList'
import { Check, Tally, toast } from '../components/ui'
import { MILESTONES, PHASES } from '../data/plan'
import { STAGES } from '../data/roadmap'
import { SUBJECTS } from '../data/subjects'
import { daysBetween, fmtDay, fmtDow, fmtLong, inRange, todayISO, weekStart } from '../lib/date'
import { fillWeekFromPlan } from '../lib/planner'
import { useCurrentStage } from '../lib/progress'
import { toggleTopic, useStore } from '../store'

const sprint = SUBJECTS.find((s) => s.id === 'sprint')!
const INTERVIEW = '2026-12-28'
const BROAD = new Set(['roles', 'projects', 'evals'])

export function currentFocusIds(today: string) {
  return SUBJECTS.filter((s) => !BROAD.has(s.id) && inRange(today, s.start, s.end)).map((s) => s.id)
}

export default function Today() {
  const today = todayISO()
  const track = useStore((s) => s.settings.track)
  const hasTasks = useStore((s) => (s.tasks[today] ?? []).length > 0)

  return (
    <div className="page">
      <div className="today-top">
        <p className="eyebrow">{fmtLong(today)}</p>
        <TrackSwitch />
      </div>

      {track === 'eval' ? <EvalHero today={today} /> : <RoadmapHero />}

      <section className="section">
        <div className="section-head">
          <h2>Today's plan</h2>
          <Link to="/week" className="small">
            Whole week
          </Link>
        </div>
        {!hasTasks && (
          <div className="empty">
            <p className="small">
              {track === 'eval' ? 'Nothing planned for today. Add the eval plan’s tasks for this week, then adjust them.' : 'Nothing planned for today. Add your next roadmap topics to this week, then adjust them.'}
            </p>
            <button
              className="btn primary"
              onClick={() => {
                const n = fillWeekFromPlan(weekStart(today))
                toast(n ? `Added ${n} tasks to this week` : 'This week already has those tasks')
              }}
            >
              <CalendarPlus size={16} /> Plan this week
            </button>
          </div>
        )}
        <TaskList date={today} />
      </section>

      {track === 'eval' ? (
        <>
          <section className="section">
            <div className="section-head">
              <h2>Subjects</h2>
              <Link to="/learn" className="small">
                Search topics
              </Link>
            </div>
            <SubjectLedger focusIds={currentFocusIds(today)} />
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
                    <div className="tiny muted">
                      {fmtLong(m.date)}
                      {m.approx ? ', approximate' : ''}
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        </>
      ) : (
        <RoadmapStages />
      )}
    </div>
  )
}

function EvalHero({ today }: { today: string }) {
  const topics = useStore((s) => s.topics)
  const sprintIndex = sprint.topics.findIndex((t) => t.date === today)
  const sprintDay = sprintIndex >= 0 ? sprint.topics[sprintIndex] : undefined
  const phase = PHASES.find((p) => inRange(today, p.start, p.end)) ?? PHASES.find((p) => p.start > today)
  const showStrip = today <= '2026-12-31'
  const stripRef = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = stripRef.current?.querySelector<HTMLElement>('[aria-current="date"]')
    const strip = stripRef.current
    if (el && strip && strip.scrollWidth > strip.clientWidth) strip.scrollLeft = el.offsetLeft - strip.clientWidth / 2 + el.clientWidth / 2
  }, [today])

  return (
    <>
      <section className="hero">
        {sprintDay ? (
          <>
            <p className="hero-kicker">
              Sprint day {sprintIndex + 1} of 12, {daysBetween(today, INTERVIEW)} days to the interview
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
              <Link className="btn primary" to={`/t/${sprintDay.id}?from=s-sprint`}>
                Open today's topic
              </Link>
              <Link className="btn" to="/s/sprint">
                Question bank
              </Link>
            </div>
          </>
        ) : today === INTERVIEW ? (
          <>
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
            {phase && (
              <p className="hero-kicker">
                {fmtDay(phase.start)} to {fmtDay(phase.end)}
              </p>
            )}
            <h1>{phase ? phase.title : 'Keep the streak going'}</h1>
            {phase && <p className="detail">{phase.line}</p>}
          </>
        )}
      </section>

      {showStrip && (
        <nav className="strip" aria-label="Sprint days" ref={stripRef}>
          {sprint.topics.map((t, i) => {
            const isToday = t.date === today
            const done = !!topics[t.id]?.done
            return (
              <Link
                key={t.id}
                to={`/t/${t.id}?from=s-sprint`}
                className={isToday ? 'today' : done ? 'done' : ''}
                aria-label={`Day ${i + 1}, ${fmtDay(t.date!)}${done ? ', done' : ''}`}
                aria-current={isToday ? 'date' : undefined}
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
        </nav>
      )}
    </>
  )
}

function RoadmapHero() {
  const current = useCurrentStage()
  const done = useStore((s) => (current ? !!s.topics[current.next.id]?.done : false))
  if (!current) {
    return (
      <section className="hero">
        <h1>Roadmap complete.</h1>
        <p className="detail">Every topic is ticked off. Revisit the evals and system design stages before each interview loop.</p>
      </section>
    )
  }
  const { stage, index, next } = current
  return (
    <section className="hero">
      <p className="hero-kicker">
        Stage {index + 1} of {STAGES.length}: {stage.title}
      </p>
      <h1>{next.title}</h1>
      <p className="detail">{next.detail}</p>
      <div className="hero-progress">
        <Tally total={current.total} done={current.done} size="lg" />
        <span className="small muted">
          {current.done} of {current.total} topics in this stage
        </span>
      </div>
      <div className="hero-actions">
        <Link className="btn primary" to={`/t/${next.id}?from=r-${stage.id}`}>
          Open topic
        </Link>
        <button className="btn" onClick={() => toggleTopic(next.id)} aria-pressed={done}>
          Mark done
        </button>
      </div>
    </section>
  )
}

function RoadmapStages() {
  const current = useCurrentStage()
  return (
    <section className="section">
      <div className="section-head">
        <h2>Stages</h2>
        <Link to="/learn" className="small">
          Search topics
        </Link>
      </div>
      <p className="small muted" style={{ maxWidth: '60ch' }}>
        Go in order; no dates. Ticking a topic here also ticks it in the eval plan.
      </p>
      <StageLedger currentId={current?.stage.id} />
    </section>
  )
}
