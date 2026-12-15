import { Link } from 'react-router-dom'
import type { Subject } from '../data/types'
import { useStore } from '../store'
import { Tally } from './ui'

export function useSubjectProgress(subject: Subject) {
  const topics = useStore((s) => s.topics)
  const done = subject.topics.filter((t) => topics[t.id]?.done).length
  const next = subject.topics.find((t) => !topics[t.id]?.done)
  return { done, total: subject.topics.length, next }
}

export function SubjectWidget({ subject, focus }: { subject: Subject; focus?: boolean }) {
  const { done, total, next } = useSubjectProgress(subject)
  return (
    <Link to={`/s/${subject.id}`} className={`widget${focus ? ' focus' : ''}`}>
      {focus && <span className="focus-tag">Current focus</span>}
      <div>
        <h3>{subject.title}</h3>
        <div className="when">{subject.when}</div>
      </div>
      <p className="next">{next ? `Next: ${next.title}` : 'All topics done'}</p>
      <div className="foot">
        <Tally total={total} done={done} />
        <span className="count">
          {done}/{total}
        </span>
      </div>
    </Link>
  )
}
