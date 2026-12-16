import { Link, useParams } from 'react-router-dom'
import { StageLedger, SubjectLedger, useRoadmapProgressOf } from '../components/lists'
import { HOME, LEARN, PageBar } from '../components/nav'
import { Tally, toast } from '../components/ui'
import { roadmapById, roadmapTopics, type Roadmap } from '../data/roadmap'
import { todayISO } from '../lib/date'
import { setSettings, useStore } from '../store'
import { currentFocusIds } from './Today'

export default function RoadmapPage() {
  const { id } = useParams()
  const roadmap = roadmapById(id)
  if (!roadmap) {
    return (
      <div className="page">
        <PageBar crumbs={[HOME, LEARN, { label: 'Not found' }]} />
        <h1>That roadmap does not exist.</h1>
        <p>
          <Link to="/learn">Pick one from Learn.</Link>
        </p>
      </div>
    )
  }
  return <RoadmapView key={roadmap.id} roadmap={roadmap} />
}

function RoadmapView({ roadmap }: { roadmap: Roadmap }) {
  const { done, total } = useRoadmapProgressOf(roadmap)
  const progress = useStore((s) => s.topics)
  const track = useStore((s) => s.settings.track)
  const next = roadmapTopics(roadmap).find((t) => !progress[t.id]?.done)
  const nextFrom = next ? (next.home.kind === 'subject' ? `s-${next.home.id}` : `r-${next.home.id}`) : ''

  return (
    <div className="page">
      <PageBar crumbs={[HOME, LEARN, { label: roadmap.title }]} right={<span className="tiny muted">{done}/{total}</span>} />
      <header className="page-head">
        <h1>{roadmap.title}</h1>
        <p>{roadmap.blurb}.</p>
        <p className="small muted" style={{ maxWidth: '64ch' }}>
          {roadmap.how}
        </p>
        <div className="hero-progress">
          <Tally total={total} done={done} size="lg" />
          <span className="small muted">
            {done} of {total} topics done
          </span>
        </div>
        <div className="hero-actions">
          {next && (
            <Link className="btn primary" to={`/t/${next.id}?from=${nextFrom}`}>
              {done ? 'Continue' : 'Start'}: {next.title}
            </Link>
          )}
          {roadmap.track &&
            (roadmap.track === track ? (
              <span className="flag">Your plan</span>
            ) : (
              <button
                className="btn"
                onClick={() => {
                  setSettings({ track: roadmap.track })
                  toast(`${roadmap.title} is now your plan on Today`)
                }}
              >
                Make this my plan
              </button>
            ))}
        </div>
      </header>

      <section className="section tight">
        <h2>{roadmap.stages ? `${roadmap.unit}s, in order` : 'Subjects'}</h2>
        {roadmap.stages ? <StageLedger stages={roadmap.stages} /> : <SubjectLedger focusIds={currentFocusIds(todayISO())} />}
      </section>
    </div>
  )
}
