import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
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
export function PageBar({ back, backLabel, title, right }: { back?: string; backLabel?: string; title?: string; right?: ReactNode }) {
  return (
    <div className="pagebar">
      {back ? (
        <Link to={back} className="pagebar-back" aria-label={`Back to ${backLabel ?? 'previous page'}`}>
          <ChevronLeft size={20} />
          <span>{backLabel}</span>
        </Link>
      ) : (
        <span />
      )}
      {title && <span className="pagebar-title">{title}</span>}
      <span className="pagebar-right">{right}</span>
    </div>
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
