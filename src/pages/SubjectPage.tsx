import { ChevronDown, ChevronLeft } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { useSubjectProgress } from '../components/SubjectWidget'
import { Check, ResourceLink, SearchLinks, Tally, toast } from '../components/ui'
import { subjectById } from '../data/subjects'
import type { Resource, ResourceKind, Subject, Topic } from '../data/types'
import { fmtLong, todayISO } from '../lib/date'
import { addLink, addTask, removeLink, setNote, toggleTopic, useStore } from '../store'

export default function SubjectPage() {
  const { id = '' } = useParams()
  const subject = subjectById(id)
  if (!subject) {
    return (
      <div className="page">
        <Link to="/subjects" className="back">
          <ChevronLeft size={16} /> Subjects
        </Link>
        <h1>That subject does not exist.</h1>
        <p>Pick one from the subjects list.</p>
      </div>
    )
  }
  return <SubjectView key={subject.id} subject={subject} />
}

function SubjectView({ subject }: { subject: Subject }) {
  const [params] = useSearchParams()
  const focusTopic = params.get('topic')
  const { done, total } = useSubjectProgress(subject)

  return (
    <div className="page">
      <header className="page-head">
        <Link to="/subjects" className="back">
          <ChevronLeft size={16} /> Subjects
        </Link>
        <p className="eyebrow">{subject.when}</p>
        <h1>{subject.title}</h1>
        <p>{subject.summary}</p>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, marginTop: 6 }}>
          <Tally total={total} done={done} size="lg" />
          <span className="small muted">
            {done} of {total} topics done
          </span>
        </div>
      </header>

      {(subject.doneWhen || subject.skip) && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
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
        <div className="rows" style={{ borderTop: '1px solid var(--line)' }}>
          {subject.topics.map((t) => (
            <TopicItem key={t.id} topic={t} initiallyOpen={t.id === focusTopic} />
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
    </div>
  )
}

const EMPTY_LINKS: Resource[] = []

function TopicItem({ topic, initiallyOpen }: { topic: Topic; initiallyOpen: boolean }) {
  const [open, setOpen] = useState(initiallyOpen)
  const ref = useRef<HTMLDivElement>(null)
  const done = useStore((s) => !!s.topics[topic.id]?.done)
  const note = useStore((s) => s.notes[topic.id] ?? '')
  const links = useStore((s) => s.links[topic.id] ?? EMPTY_LINKS)

  useEffect(() => {
    if (initiallyOpen) ref.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })
  }, [initiallyOpen])

  const bodyId = `topic-body-${topic.id}`

  return (
    <div ref={ref} className={`topic${open ? ' open' : ''}${done ? ' is-done' : ''}`} style={{ scrollMarginTop: 16 }}>
      <div className="topic-head">
        <Check on={done} onClick={() => toggleTopic(topic.id)} label={`Mark ${topic.title} done`} />
        <button type="button" className="topic-toggle" aria-expanded={open} aria-controls={bodyId} onClick={() => setOpen((o) => !o)}>
          <span style={{ minWidth: 0 }}>
            <span className="t">{topic.title}</span>
            <span className="d" style={{ display: 'block' }}>
              {[topic.date ? fmtLong(topic.date) : '', open ? '' : topic.detail].filter(Boolean).join(' · ')}
            </span>
          </span>
          <ChevronDown size={20} className="chev" />
        </button>
      </div>
      {open && (
        <div className="topic-body" id={bodyId}>
          <p>{topic.detail}</p>
          {topic.output && (
            <div className="note-box" style={{ borderColor: 'var(--marker)' }}>
              <strong>Output by night</strong>
              <span className="small">{topic.output}</span>
            </div>
          )}

          {topic.resources && topic.resources.length > 0 && (
            <div>
              <div className="label">Verified picks</div>
              <div className="res-list">
                {topic.resources.map((r) => (
                  <ResourceLink key={r.url} r={r} />
                ))}
              </div>
            </div>
          )}

          <div>
            <div className="label">Find more on</div>
            <SearchLinks query={topic.query ?? topic.title} />
          </div>

          <div>
            <div className="label">Your links</div>
            {links.length > 0 && (
              <div className="res-list" style={{ marginBottom: 8 }}>
                {links.map((l) => (
                  <ResourceLink key={l.url} r={l} onRemove={() => removeLink(topic.id, l.url)} />
                ))}
              </div>
            )}
            <AddLinkForm topicId={topic.id} />
          </div>

          <div>
            <label className="label" htmlFor={`note-${topic.id}`} style={{ display: 'block' }}>
              Notes
            </label>
            <textarea
              id={`note-${topic.id}`}
              className="field"
              placeholder="Key ideas, formulas, interview answers in your own words"
              value={note}
              onChange={(e) => setNote(topic.id, e.target.value)}
            />
          </div>

          <PlanIt topic={topic} />
        </div>
      )}
    </div>
  )
}

function guessKind(url: string): ResourceKind {
  if (/youtu\.?be/.test(url)) return 'youtube'
  if (/udemy\.com/.test(url)) return 'udemy'
  if (/github\.com/.test(url)) return 'repo'
  if (/arxiv\.org/.test(url)) return 'paper'
  if (/docs\.|\/docs\//.test(url)) return 'docs'
  return 'blog'
}

function AddLinkForm({ topicId }: { topicId: string }) {
  const [url, setUrl] = useState('')
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')
  const submit = (e: FormEvent) => {
    e.preventDefault()
    let parsed: URL
    try {
      parsed = new URL(url.trim())
    } catch {
      setError('Paste a full link that starts with https://')
      return
    }
    addLink(topicId, { kind: guessKind(parsed.href), title: title.trim() || parsed.hostname.replace(/^www\./, ''), url: parsed.href })
    setUrl('')
    setTitle('')
    setError('')
  }
  return (
    <form className="inline-form" onSubmit={submit}>
      <label className="sr-only" htmlFor={`url-${topicId}`}>
        Link
      </label>
      <input id={`url-${topicId}`} className="field" placeholder="https://…" value={url} onChange={(e) => setUrl(e.target.value)} inputMode="url" />
      <label className="sr-only" htmlFor={`ttl-${topicId}`}>
        Title
      </label>
      <input id={`ttl-${topicId}`} className="field" placeholder="Title (optional)" value={title} onChange={(e) => setTitle(e.target.value)} />
      <button className="btn" type="submit" disabled={!url.trim()}>
        Save link
      </button>
      {error && (
        <p className="small" style={{ color: 'var(--danger)', width: '100%' }}>
          {error}
        </p>
      )}
    </form>
  )
}

function PlanIt({ topic }: { topic: Topic }) {
  const [date, setDate] = useState(topic.date && topic.date >= todayISO() ? topic.date : todayISO())
  return (
    <div className="inline-form" style={{ alignItems: 'center' }}>
      <label className="small" htmlFor={`plan-${topic.id}`}>
        Plan this topic on
      </label>
      <input id={`plan-${topic.id}`} className="field" type="date" value={date} onChange={(e) => setDate(e.target.value)} style={{ flex: '0 1 180px' }} />
      <button
        type="button"
        className="btn"
        onClick={() => {
          addTask(date, { title: topic.title, minutes: 120, topicId: topic.id, source: 'user' })
          toast(`Added to ${fmtLong(date)}`)
        }}
      >
        Add to week plan
      </button>
    </div>
  )
}
