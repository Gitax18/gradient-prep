import { Link, useParams } from 'react-router-dom'
import { HOME, LEARN, PageBar, TopicRow } from '../components/nav'
import { useSubjectProgress } from '../components/SubjectWidget'
import { ResourceLink, Tally } from '../components/ui'
import { topicById, type IndexedTopic } from '../data/roadmap'
import { SUBJECTS, subjectById } from '../data/subjects'
import type { Subject } from '../data/types'

export default function SubjectPage() {
  const { id = '' } = useParams()
  const subject = subjectById(id)
  if (!subject) {
    return (
      <div className="page">
        <PageBar crumbs={[HOME, LEARN, { label: 'Not found' }]} />
        <h1>That subject does not exist.</h1>
        <p>Pick one from the Learn tab.</p>
      </div>
    )
  }
  return <SubjectView key={subject.id} subject={subject} />
}

function SubjectView({ subject }: { subject: Subject }) {
  const { done, total, next } = useSubjectProgress(subject)
  const topics = subject.topics.map((t) => topicById(t.id)).filter((t): t is IndexedTopic => !!t)
  const i = SUBJECTS.findIndex((s) => s.id === subject.id)
  const prev = SUBJECTS[i - 1]
  const after = SUBJECTS[i + 1]

  return (
    <div className="page">
      <PageBar
        crumbs={[HOME, LEARN, { label: 'AI eval interview', to: '/learn/eval' }, { label: subject.short }]}
        right={<span className="tiny muted">{done}/{total}</span>}
      />

      <header className="page-head">
        <p className="hero-kicker">{subject.when}</p>
        <h1>{subject.title}</h1>
        <p>{subject.summary}</p>
        <div className="hero-progress">
          <Tally total={total} done={done} size="lg" />
          <span className="small muted">
            {done} of {total} topics done
          </span>
        </div>
        {next && (
          <div className="hero-actions">
            <Link className="btn primary" to={`/t/${next.id}?from=s-${subject.id}`}>
              {done ? 'Continue' : 'Start'}: {next.title}
            </Link>
          </div>
        )}
      </header>

      {(subject.doneWhen || subject.skip) && (
        <div className="notes-pair">
          {subject.doneWhen && (
            <div className="note-box" style={{ borderColor: 'var(--accent)' }}>
              <strong>Done when</strong>
              <span className="small">{subject.doneWhen}</span>
            </div>
          )}
          {subject.skip && (
            <div className="note-box">
              <strong>Skip</strong>
              <span className="small muted">{subject.skip}</span>
            </div>
          )}
        </div>
      )}

      <section className="section">
        <h2>Topics</h2>
        <p className="small muted">Tick a box when you have learned a topic. Tap a topic to open its resources, notes and links.</p>
        <div className="topic-list">
          {topics.map((t) => (
            <TopicRow key={t.id} topic={t} from={`s-${subject.id}`} />
          ))}
        </div>
      </section>

      {subject.frame && (
        <section className="section">
          <h2>Answer frame for any "design an eval" question</h2>
          <ol className="qlist">
            {subject.frame.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ol>
        </section>
      )}

      {subject.questions && (
        <section className="section">
          <h2>{subject.id === 'sprint' ? 'Question bank to answer out loud' : 'You should be able to answer'}</h2>
          <ul className="qlist">
            {subject.questions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="section">
        <h2>Core resources</h2>
        <div className="res-list">
          {subject.resources.map((r) => (
            <ResourceLink key={r.url} r={r} />
          ))}
        </div>
      </section>

      <nav className="pager" aria-label="Other subjects">
        {prev ? (
          <Link to={`/s/${prev.id}`} className="pager-link">
            <span className="tiny muted">Previous subject</span>
            {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {after && (
          <Link to={`/s/${after.id}`} className="pager-link next">
            <span className="tiny muted">Next subject</span>
            {after.title}
          </Link>
        )}
      </nav>
    </div>
  )
}
