import { Link, useParams } from 'react-router-dom'
import { HOME, LEARN, PageBar, TopicRow } from '../components/nav'
import { useStageProgress } from '../components/SubjectWidget'
import { ResourceLink, Tally } from '../components/ui'
import { roadmapOfStage, stageById, stageLabel, stageTopics, type Roadmap, type Stage } from '../data/roadmap'
import { fmtLong } from '../lib/date'

export default function StagePage() {
  const { id = '' } = useParams()
  const stage = stageById(id)
  const roadmap = roadmapOfStage(id)
  if (!stage || !roadmap) {
    return (
      <div className="page">
        <PageBar crumbs={[HOME, LEARN, { label: 'Not found' }]} />
        <h1>That step does not exist.</h1>
        <p>Pick a roadmap from the Learn tab.</p>
      </div>
    )
  }
  return <StageView key={stage.id} stage={stage} roadmap={roadmap} />
}

function StageView({ stage, roadmap }: { stage: Stage; roadmap: Roadmap }) {
  const { done, total, next } = useStageProgress(stage)
  const stages = roadmap.stages ?? []
  const i = stages.findIndex((s) => s.id === stage.id)
  const prev = stages[i - 1]
  const after = stages[i + 1]
  const unit = roadmap.unit
  const dated = stages.filter((s) => s.date).length

  return (
    <div className="page">
      <PageBar
        crumbs={[HOME, LEARN, { label: roadmap.title, to: `/learn/${roadmap.id}` }, { label: stage.title }]}
        right={<span className="tiny muted">{done}/{total}</span>}
      />

      <header className="page-head">
        <p className="hero-kicker">
          {stage.date
            ? `${roadmap.title}: day ${i + 1} of ${dated}, ${fmtLong(stage.date)}`
            : unit === 'Day'
              ? `${roadmap.title}: after the interview`
              : `${roadmap.title}: ${unit.toLowerCase()} ${i + 1} of ${stages.length}`}
        </p>
        <h1>{stage.title}</h1>
        <p>{stage.why}</p>
        <div className="hero-progress">
          <Tally total={total} done={done} size="lg" />
          <span className="small muted">
            {done} of {total} topics done
          </span>
        </div>
        {next && (
          <div className="hero-actions">
            <Link className="btn primary" to={`/t/${next.id}?from=r-${stage.id}`}>
              {done ? 'Continue' : 'Start'}: {next.title}
            </Link>
          </div>
        )}
      </header>

      <section className="section tight">
        <h2>Topics, in order</h2>
        <p className="small muted">Tick a box when you have learned a topic. Tap a topic to open its resources, questions and notes.</p>
        <div className="topic-list">
          {stageTopics(stage).map((t, n) => (
            <TopicRow key={t.id} topic={t} from={`r-${stage.id}`} index={n + 1} />
          ))}
        </div>
      </section>

      <div className="note-box" style={{ borderColor: 'var(--marker)' }}>
        <strong>{stage.date ? 'Output by tonight' : `Build this to finish the ${unit.toLowerCase()}`}</strong>
        <span className="small">{stage.build}</span>
      </div>

      {stage.resources && stage.resources.length > 0 && (
        <section className="section tight">
          <h2>Main resources for this {unit.toLowerCase()}</h2>
          <div className="res-list">
            {stage.resources.map((r) => (
              <ResourceLink key={r.url} r={r} />
            ))}
          </div>
        </section>
      )}

      <nav className="pager" aria-label={`Other ${unit.toLowerCase()}s`}>
        {prev ? (
          <Link to={`/r/${prev.id}`} className="pager-link">
            <span className="tiny muted">{stageLabel(roadmap, i - 1, prev)}</span>
            {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {after && (
          <Link to={`/r/${after.id}`} className="pager-link next">
            <span className="tiny muted">{stageLabel(roadmap, i + 1, after)}</span>
            {after.title}
          </Link>
        )}
      </nav>
    </div>
  )
}
