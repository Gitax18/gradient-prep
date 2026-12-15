import { Link, useParams } from 'react-router-dom'
import { PageBar, TopicRow } from '../components/nav'
import { useStageProgress } from '../components/SubjectWidget'
import { Tally } from '../components/ui'
import { STAGES, stageById, stageTopics, type Stage } from '../data/roadmap'

export default function StagePage() {
  const { id = '' } = useParams()
  const stage = stageById(id)
  if (!stage) {
    return (
      <div className="page">
        <PageBar back="/learn" backLabel="Learn" />
        <h1>That stage does not exist.</h1>
        <p>Pick one from the Learn tab.</p>
      </div>
    )
  }
  return <StageView key={stage.id} stage={stage} />
}

function StageView({ stage }: { stage: Stage }) {
  const { done, total, next } = useStageProgress(stage)
  const i = STAGES.findIndex((s) => s.id === stage.id)
  const prev = STAGES[i - 1]
  const after = STAGES[i + 1]

  return (
    <div className="page">
      <PageBar back="/learn" backLabel="Learn" title={`Stage ${i + 1}`} right={<span className="tiny muted">{done}/{total}</span>} />

      <header className="page-head">
        <p className="hero-kicker">
          Stage {i + 1} of {STAGES.length}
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

      <div className="note-box" style={{ borderColor: 'var(--marker)' }}>
        <strong>Build to finish the stage</strong>
        <span className="small">{stage.build}</span>
      </div>

      <section className="section">
        <h2>Topics, in order</h2>
        <div className="topic-list">
          {stageTopics(stage).map((t, n) => (
            <TopicRow key={t.id} topic={t} from={`r-${stage.id}`} index={n + 1} />
          ))}
        </div>
      </section>

      <nav className="pager" aria-label="Other stages">
        {prev ? (
          <Link to={`/r/${prev.id}`} className="pager-link">
            <span className="tiny muted">Stage {i}</span>
            {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {after && (
          <Link to={`/r/${after.id}`} className="pager-link next">
            <span className="tiny muted">Stage {i + 2}</span>
            {after.title}
          </Link>
        )}
      </nav>
    </div>
  )
}
