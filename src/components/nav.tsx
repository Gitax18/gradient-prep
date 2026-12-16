import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { IndexedTopic } from '../data/roadmap'
import { fmtDay } from '../lib/date'
import { setSettings, toggleTopic, useStore, type Track } from '../store'
import { Check, Tally } from './ui'

export const TRACKS: { id: Track; label: string; hint: string }[] = [
  { id: 'general', label: 'AI engineering', hint: 'A self-paced roadmap from zero to AI engineer, with no deadlines. Best if you are starting out.' },
  { id: 'eval', label: 'Eval sprint', hint: 'A dated plan for an AI evaluation engineer interview on 28 Dec, then internships and placements.' },
  { id: 'safety', label: 'Safety sprint', hint: 'A 12-day plan for an AI safety engineer interview on 28 Dec: LLM attacks, OWASP, MITRE ATLAS, guardrails and reports.' },
]

export function TrackSwitch({ explain = false }: { explain?: boolean }) {
  const track = useStore((s) => s.settings.track)
  return (
    <div>
      <div className="segmented" role="radiogroup" aria-label="Plan">
        {TRACKS.map((t) => (
          <button key={t.id} role="radio" aria-checked={track === t.id} title={t.hint} onClick={() => setSettings({ track: t.id })}>
            {t.label}
          </button>
        ))}
      </div>
      {explain && <p className="tiny muted track-hint">{TRACKS.find((t) => t.id === track)?.hint}</p>}
    </div>
  )
}

/** Sticky bar at the top of inner pages: where you came from, and where you are. */
export type Crumb = { label: string; to?: string }

/** The first crumb on every screen. */
export const HOME: Crumb = { label: 'Today', to: '/' }
export const LEARN: Crumb = { label: 'Learn', to: '/learn' }

/**
 * Sticky top bar with a breadcrumb trail. On phones the trail scrolls sideways and
 * starts scrolled to the end, and a back arrow goes up one level.
 */
export function PageBar({ crumbs, right }: { crumbs: Crumb[]; right?: ReactNode }) {
  const trail = useRef<HTMLOListElement>(null)
  const parent = crumbs.length > 1 ? crumbs[crumbs.length - 2] : undefined
  const key = crumbs.map((c) => c.label).join('/')
  useEffect(() => {
    const el = trail.current
    if (!el) return
    el.scrollLeft = el.scrollWidth
    const mark = () => el.classList.toggle('clip-start', el.scrollLeft > 2)
    mark()
    el.addEventListener('scroll', mark, { passive: true })
    return () => el.removeEventListener('scroll', mark)
  }, [key])
  return (
    <nav className="pagebar" aria-label="Breadcrumb">
      {parent?.to ? (
        <Link to={parent.to} className="pagebar-up" aria-label={`Back to ${parent.label}`}>
          <ChevronLeft size={20} />
        </Link>
      ) : (
        <span className="pagebar-up-spacer" />
      )}
      <ol className="crumbs" ref={trail}>
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1
          return (
            <li key={`${c.label}-${i}`} className={last ? 'current' : undefined}>
              {!last && c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current={last ? 'page' : undefined}>{c.label}</span>}
              {!last && <ChevronRight size={14} className="crumb-sep" aria-hidden="true" />}
            </li>
          )
        })}
      </ol>
      <span className="pagebar-right">{right}</span>
    </nav>
  )
}

/** A full-width row with a tally meter: used for subjects and roadmap stages. */
export function LedgerRow({
  to,
  index,
  title,
  meta,
  next,
  done,
  total,
  flag,
}: {
  to: string
  index?: number
  title: string
  meta?: string
  next?: string
  done: number
  total: number
  flag?: string
}) {
  const complete = total > 0 && done === total
  return (
    <Link to={to} className={`ledger-row${complete ? ' complete' : ''}`}>
      {index !== undefined && <span className="ledger-index">{index}</span>}
      <span className="ledger-main">
        <span className="ledger-title">
          {title}
          {flag && <span className="flag">{flag}</span>}
        </span>
        {meta && <span className="ledger-meta">{meta}</span>}
        {next && <span className="ledger-next">{complete ? 'All topics done' : `Next: ${next}`}</span>}
      </span>
      <span className="ledger-progress">
        <Tally total={total} done={done} />
        <span className="ledger-count">
          {done}/{total}
        </span>
      </span>
      <ChevronRight size={18} className="ledger-chev" aria-hidden="true" />
    </Link>
  )
}

/** A topic in a list: tick it off here, tap the text to open the full topic page. */
export function TopicRow({ topic, from, index }: { topic: IndexedTopic; from: string; index?: number }) {
  const done = useStore((s) => !!s.topics[topic.id]?.done)
  return (
    <div className={`topic-row${done ? ' is-done' : ''}`}>
      <Check on={done} onClick={() => toggleTopic(topic.id)} label={`Mark ${topic.title} done`} />
      <Link to={`/t/${topic.id}?from=${from}`} className="topic-link">
        <span className="topic-title">
          {index !== undefined && <span className="topic-num">{index}</span>}
          {topic.title}
        </span>
        <span className="topic-sub">
          {topic.date ? `${fmtDay(topic.date)}: ` : ''}
          {topic.detail}
        </span>
      </Link>
      <ChevronRight size={18} className="ledger-chev" aria-hidden="true" />
    </div>
  )
}
