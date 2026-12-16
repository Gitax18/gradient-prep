import { Check as CheckIcon, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { HOME, LEARN, PageBar, type Crumb } from '../components/nav'
import { ResourceLink, SearchLinks, toast } from '../components/ui'
import { roadmapById, roadmapOfStage, stageById, stageTopics, topicById, type IndexedTopic } from '../data/roadmap'
import type { Stage, Subject } from '../data/types'
import { subjectById } from '../data/subjects'
import type { Resource, ResourceKind } from '../data/types'
import { fmtLong, todayISO } from '../lib/date'
import { addLink, addTask, removeLink, setNote, toggleTopic, useStore } from '../store'

const EMPTY_LINKS: Resource[] = []

function stageTrail(stage: Stage): Crumb[] {
  const r = roadmapOfStage(stage.id)
  return [HOME, LEARN, ...(r ? [{ label: r.title, to: `/learn/${r.id}` }] : []), { label: stage.title, to: `/r/${stage.id}` }]
}

function subjectTrail(subject: Subject): Crumb[] {
  const evalPlan = roadmapById('eval')!
  return [HOME, LEARN, { label: evalPlan.title, to: '/learn/eval' }, { label: subject.short, to: `/s/${subject.id}` }]
}

/** Works out which list the topic was opened from, so prev/next and the breadcrumbs stay in that list. */
function useContext(topic: IndexedTopic): { from: string; trail: Crumb[]; list: IndexedTopic[] } {
  const [params] = useSearchParams()
  const from = params.get('from') ?? (topic.home.kind === 'subject' ? `s-${topic.home.id}` : `r-${topic.home.id}`)
  const kind = from.slice(0, 1)
  const id = from.slice(2)
  if (kind === 'r') {
    const stage = stageById(id) ?? (topic.home.kind === 'extra' ? stageById(topic.home.id) : undefined)
    if (stage) {
      return { from: `r-${stage.id}`, trail: stageTrail(stage), list: stageTopics(stage) }
    }
  }
  const subject = subjectById(kind === 's' ? id : topic.home.id) ?? subjectById(topic.home.id)
  if (subject) {
    return {
      from: `s-${subject.id}`,
      trail: subjectTrail(subject),
      list: subject.topics.map((t) => topicById(t.id)).filter((t): t is IndexedTopic => !!t),
    }
  }
  const home = topic.home.kind === 'extra' ? stageById(topic.home.id) : undefined
  if (home) return { from: `r-${home.id}`, trail: stageTrail(home), list: stageTopics(home) }
  return { from, trail: [HOME, LEARN], list: [topic] }
}

export default function TopicPage() {
  const { id = '' } = useParams()
  const topic = topicById(id)
  if (!topic) {
    return (
      <div className="page">
        <PageBar crumbs={[HOME, LEARN, { label: 'Not found' }]} />
        <h1>That topic does not exist.</h1>
        <p>Search for it in the Learn tab.</p>
      </div>
    )
  }
  return <TopicView key={topic.id} topic={topic} />
}

function TopicView({ topic }: { topic: IndexedTopic }) {
  const ctx = useContext(topic)
  const done = useStore((s) => !!s.topics[topic.id]?.done)
  const note = useStore((s) => s.notes[topic.id] ?? '')
  const links = useStore((s) => s.links[topic.id] ?? EMPTY_LINKS)
  const pos = ctx.list.findIndex((t) => t.id === topic.id)
  const prev = pos > 0 ? ctx.list[pos - 1] : undefined
  const next = pos >= 0 && pos < ctx.list.length - 1 ? ctx.list[pos + 1] : undefined
  const q = `?from=${ctx.from}`

  return (
    <div className="page topic-page">
      <PageBar crumbs={[...ctx.trail, { label: topic.title }]} right={pos >= 0 ? <span className="tiny muted">{pos + 1} of {ctx.list.length}</span> : undefined} />

      <header className="page-head">
        {topic.date && <p className="hero-kicker">{fmtLong(topic.date)}</p>}
        <h1 className="topic-h1">{topic.title}</h1>
        <p className="lead">{topic.detail}</p>
      </header>

      {topic.output && (
        <div className="note-box" style={{ borderColor: 'var(--marker)' }}>
          <strong>Output by night</strong>
          <span className="small">{topic.output}</span>
        </div>
      )}

      {topic.questions && topic.questions.length > 0 && (
        <section className="section tight">
          <h3>Interview questions</h3>
          <p className="small muted">Practise answering these out loud. Where a company is named, the question comes from a public interview report.</p>
          <ol className="q-list">
            {topic.questions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ol>
        </section>
      )}

      {topic.resources && topic.resources.length > 0 && (
        <section className="section tight">
          <h3>Picked resources</h3>
          <p className="small muted">Start here. These were checked by hand.</p>
          <div className="res-list">
            {topic.resources.map((r) => (
              <ResourceLink key={r.url} r={r} />
            ))}
          </div>
        </section>
      )}

      <section className="section tight">
        <h3>Find more</h3>
        <p className="small muted">Opens a search for this topic in a new tab.</p>
        <SearchLinks query={topic.query ?? topic.title} />
      </section>

      <section className="section tight">
        <h3>Your links</h3>
        <p className="small muted">Save a video or article that helped you. Only you can see it; it stays on this device.</p>
        {links.length > 0 && (
          <div className="res-list">
            {links.map((l) => (
              <ResourceLink key={l.url} r={l} onRemove={() => removeLink(topic.id, l.url)} />
            ))}
          </div>
        )}
        <AddLinkForm topicId={topic.id} />
      </section>

      <section className="section tight">
        <label htmlFor={`note-${topic.id}`}>
          <h3>Notes</h3>
        </label>
        <textarea
          id={`note-${topic.id}`}
          className="field"
          placeholder="Key ideas, formulas, interview answers in your own words. Saved as you type."
          value={note}
          onChange={(e) => setNote(topic.id, e.target.value)}
        />
      </section>

      <section className="section tight">
        <h3>Plan it</h3>
        <p className="small muted">Add this topic to a day in your Week planner.</p>
        <PlanIt topic={topic} />
      </section>

      <div className="actionbar" role="group" aria-label="Topic actions">
        {prev ? (
          <Link className="btn icon-lg" to={`/t/${prev.id}${q}`} aria-label={`Previous topic: ${prev.title}`}>
            <ChevronLeft size={20} />
          </Link>
        ) : (
          <span className="btn icon-lg" aria-hidden="true" style={{ visibility: 'hidden' }} />
        )}
        <button
          className={`btn ${done ? '' : 'primary'} grow-btn`}
          onClick={() => {
            toggleTopic(topic.id)
            if (!done) toast(next ? 'Marked done. Next topic is one tap away.' : 'Marked done.')
          }}
          aria-pressed={done}
        >
          {done ? (
            <>
              <CheckIcon size={18} /> Done. Undo
            </>
          ) : (
            'Mark done'
          )}
        </button>
        {next ? (
          <Link className={`btn icon-lg${done ? ' primary' : ''}`} to={`/t/${next.id}${q}`} aria-label={`Next topic: ${next.title}`}>
            <ChevronRight size={20} />
          </Link>
        ) : (
          <span className="btn icon-lg" aria-hidden="true" style={{ visibility: 'hidden' }} />
        )}
      </div>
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
    <form className="stack-form" onSubmit={submit}>
      <label className="sr-only" htmlFor={`url-${topicId}`}>
        Link
      </label>
      <input id={`url-${topicId}`} className="field" placeholder="Paste a link: https://…" value={url} onChange={(e) => setUrl(e.target.value)} inputMode="url" />
      {url.trim() && (
        <>
          <label className="sr-only" htmlFor={`ttl-${topicId}`}>
            Title
          </label>
          <input id={`ttl-${topicId}`} className="field" placeholder="Title (optional)" value={title} onChange={(e) => setTitle(e.target.value)} />
          <button className="btn" type="submit">
            Save link
          </button>
        </>
      )}
      {error && (
        <p className="small" style={{ color: 'var(--danger)' }}>
          {error}
        </p>
      )}
    </form>
  )
}

function PlanIt({ topic }: { topic: IndexedTopic }) {
  const [date, setDate] = useState(topic.date && topic.date >= todayISO() ? topic.date : todayISO())
  return (
    <div className="inline-form" style={{ alignItems: 'center' }}>
      <label className="sr-only" htmlFor={`plan-${topic.id}`}>
        Day
      </label>
      <input id={`plan-${topic.id}`} className="field" type="date" value={date} onChange={(e) => setDate(e.target.value)} style={{ flex: '1 1 150px' }} />
      <button
        type="button"
        className="btn"
        onClick={() => {
          addTask(date, { title: topic.title, minutes: 120, topicId: topic.id, source: 'user' })
          toast(`Added to ${fmtLong(date)}`)
        }}
      >
        Add to that day
      </button>
    </div>
  )
}
