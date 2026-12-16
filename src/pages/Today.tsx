import { CalendarPlus } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { StageLedger, SubjectLedger } from '../components/lists'
import { PageBar, TrackSwitch } from '../components/nav'
import { X } from 'lucide-react'
import { TaskList } from '../components/TaskList'
import { Check, Tally, toast } from '../components/ui'
import { MILESTONES, PHASES } from '../data/plan'
import { roadmapById, roadmapTopics, stageTopics, STAGES, type RoadmapId } from '../data/roadmap'
import { SAFETY_INTERVIEW, SAFETY_STAGES } from '../data/tracks/safety'
import { TopicRow } from '../components/nav'
import { SUBJECTS } from '../data/subjects'
import { daysBetween, fmtDay, fmtDow, fmtLong, inRange, todayISO, weekStart } from '../lib/date'
import { fillWeekFromPlan } from '../lib/planner'
import { useCurrentStage } from '../lib/progress'
import { setSettings, toggleTopic, useStore } from '../store'
import { LedgerRow } from '../components/nav'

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
      <PageBar crumbs={[{ label: 'Today' }]} />
      <div className="today-top">
        <p className="eyebrow">{fmtLong(today)}</p>
        <TrackSwitch explain />
      </div>

      <Guide />

      {track === 'eval' ? <EvalHero today={today} /> : track === 'safety' ? <SafetyHero today={today} /> : <RoadmapHero />}

      <section className="section">
        <div className="section-head">
          <h2>Today's plan</h2>
          <Link to="/week" className="small">
            Whole week
          </Link>
        </div>
        <p className="small muted section-hint">Tick tasks as you finish them. The arrow moves a task to tomorrow; add your own at the bottom.</p>
        {!hasTasks && (
          <div className="empty">
            <p className="small">
              {track === 'general'
                ? 'Nothing planned for today. Add your next roadmap topics to this week, then adjust them.'
                : 'Nothing planned for today. Add this week’s sprint tasks, then adjust them.'}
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
      ) : track === 'safety' ? (
        <section className="section">
          <div className="section-head">
            <h2>Sprint days</h2>
            <Link to="/learn/safety" className="small">
              Open in Learn
            </Link>
          </div>
          <StageLedger stages={SAFETY_STAGES} />
        </section>
      ) : (
        <RoadmapStages />
      )}

      <section className="section">
        <h2>Also learning</h2>
        <p className="small muted" style={{ maxWidth: '60ch' }}>
          System design and AWS have their own step-by-step roadmaps. Work on them alongside your main plan.
        </p>
        <div className="ledger">
          <SideRoadmap id="sd" />
          <SideRoadmap id="aws" />
        </div>
      </section>
    </div>
  )
}

function SafetyHero({ today }: { today: string }) {
  const idx = SAFETY_STAGES.findIndex((s) => s.date === today)
  const before = today < SAFETY_STAGES[0].date!
  const left = daysBetween(today, SAFETY_INTERVIEW)
  if (today === SAFETY_INTERVIEW) {
    return (
      <section className="hero">
        <p className="hero-kicker">AI safety engineer interview</p>
        <h1>Interview day.</h1>
        <p className="detail">Read your one-page revision sheet, then stop studying. Walk in with your threat model, your three findings and your two STAR stories ready.</p>
      </section>
    )
  }
  if (idx < 0) {
    const after = SAFETY_STAGES[SAFETY_STAGES.length - 1]
    return (
      <section className="hero">
        <p className="hero-kicker">AI safety sprint</p>
        <h1>{before ? 'The sprint starts on 16 Dec.' : 'The sprint is over.'}</h1>
        <p className="detail">{before ? 'Open day 1 to see what is coming.' : 'Keep going with what comes after the interview, or switch your plan to AI engineering.'}</p>
        <div className="hero-actions">
          <Link className="btn primary" to={`/r/${before ? SAFETY_STAGES[0].id : after.id}`}>
            {before ? 'Open day 1' : 'After the interview'}
          </Link>
        </div>
      </section>
    )
  }
  const stage = SAFETY_STAGES[idx]
  return (
    <section className="hero">
      <p className="hero-kicker">
        Safety sprint day {idx + 1} of 12, {left} days to the interview
      </p>
      <h1>{stage.title.split(' · ')[1] ?? stage.title}</h1>
      <p className="detail">{stage.why}</p>
      <div className="topic-list" style={{ marginTop: 12 }}>
        {stageTopics(stage).map((t, n) => (
          <TopicRow key={t.id} topic={t} from={`r-${stage.id}`} index={n + 1} />
        ))}
      </div>
      <div className="note-box" style={{ borderColor: 'var(--marker)', marginTop: 14 }}>
        <strong>Output by tonight</strong>
        <span className="small">{stage.build}</span>
      </div>
    </section>
  )
}

function SideRoadmap({ id }: { id: RoadmapId }) {
  const r = roadmapById(id)!
  const done = useStore((s) => s.topics)
  const topics = roadmapTopics(r)
  const next = topics.find((t) => !done[t.id]?.done)
  return <LedgerRow to={`/learn/${id}`} title={r.title} meta={r.blurb} next={next?.title} done={topics.filter((t) => done[t.id]?.done).length} total={topics.length} />
}

/** First-visit explainer. Dismiss it here; bring it back from Settings. */
function Guide() {
  const show = useStore((s) => s.settings.showGuide)
  if (!show) return null
  return (
    <section className="guide" aria-labelledby="guide-title">
      <div className="guide-head">
        <h2 id="guide-title">New here? How Gradient works</h2>
        <button className="btn ghost icon" aria-label="Hide this guide" onClick={() => setSettings({ showGuide: false })}>
          <X size={18} />
        </button>
      </div>
      <ol className="guide-steps">
        <li>
          <strong>Pick a plan above.</strong> <em>AI engineering</em> starts from zero and has no deadlines. <em>Eval sprint</em> and <em>Safety sprint</em> are day-by-day plans for two interviews on 28 Dec.
        </li>
        <li>
          <strong>Today</strong> shows your next topic and today's tasks. Tap <em>Plan this week</em> to fill your week automatically.
        </li>
        <li>
          <strong>Learn</strong> has five roadmaps: AI engineering, System design, AWS and the two interview sprints. Open any topic for what to study, links, interview questions and notes.
        </li>
        <li>
          <strong>Week</strong> is your planner: add, move and tick off tasks. <strong>Books</strong> tells you which chapters are worth reading.
        </li>
        <li>
          Your progress is saved on this device only, with no account. Make a backup from <strong>Settings</strong> now and then.
        </li>
      </ol>
      <button className="btn primary" onClick={() => setSettings({ showGuide: false })}>
        Got it
      </button>
    </section>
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
        <p className="detail">Every topic is ticked off. Keep going with the System design and AWS roadmaps, and revisit the evals stage before each interview.</p>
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
  return (
    <section className="section">
      <div className="section-head">
        <h2>Stages</h2>
        <Link to="/learn/ai" className="small">
          Open in Learn
        </Link>
      </div>
      <p className="small muted" style={{ maxWidth: '60ch' }}>
        Go in order, at your own pace. If you already know a topic, skim it and tick it off. Each stage ends with something to build.
      </p>
      <StageLedger stages={STAGES} />
    </section>
  )
}
