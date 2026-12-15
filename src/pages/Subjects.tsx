import { Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { StageLedger, SubjectLedger } from '../components/lists'
import { TopicRow, TrackSwitch } from '../components/nav'
import { ALL_INDEXED } from '../data/roadmap'
import { todayISO } from '../lib/date'
import { useCurrentStage } from '../lib/progress'
import { useStore } from '../store'
import { currentFocusIds } from './Today'

export default function Learn() {
  const [q, setQ] = useState('')
  const track = useStore((s) => s.settings.track)
  const topics = useStore((s) => s.topics)
  const current = useCurrentStage()
  const doneCount = ALL_INDEXED.filter((t) => topics[t.id]?.done).length

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase()
    if (needle.length < 2) return []
    return ALL_INDEXED.filter((t) => `${t.title} ${t.detail} ${t.home.label}`.toLowerCase().includes(needle)).slice(0, 40)
  }, [q])

  return (
    <div className="page">
      <header className="page-head">
        <h1>Learn</h1>
        <p className="muted small">
          {ALL_INDEXED.length} topics, {doneCount} done. Each topic has picked resources, quick searches on YouTube, Udemy and blogs, your links and notes.
        </p>
      </header>

      <div className="search">
        <Search size={18} />
        <label className="sr-only" htmlFor="topic-search">
          Search all topics
        </label>
        <input
          id="topic-search"
          className="field"
          type="search"
          placeholder="Search topics, like KV cache"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          enterKeyHint="search"
        />
        {q && (
          <button className="search-clear" aria-label="Clear search" onClick={() => setQ('')}>
            <X size={16} />
          </button>
        )}
      </div>

      {q.trim().length >= 2 ? (
        <section className="section">
          <p className="small muted">{results.length ? `${results.length} matching topics` : 'No topics match. Try a shorter word.'}</p>
          <div className="topic-list">
            {results.map((t) => (
              <TopicRow key={t.id} topic={t} from={t.home.kind === 'subject' ? `s-${t.home.id}` : `r-${t.home.id}`} />
            ))}
          </div>
        </section>
      ) : (
        <>
          <TrackSwitch />
          {track === 'eval' ? <SubjectLedger focusIds={currentFocusIds(todayISO())} /> : <StageLedger currentId={current?.stage.id} />}
        </>
      )}
    </div>
  )
}
