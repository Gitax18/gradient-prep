import { Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Navigate, useSearchParams } from 'react-router-dom'
import { RoadmapCards } from '../components/lists'
import { HOME, PageBar, TopicRow } from '../components/nav'
import { ALL_INDEXED, roadmapById } from '../data/roadmap'
import { useStore } from '../store'

/** Learn hub: search everything, or open one roadmap. */
export default function Learn() {
  const [q, setQ] = useState('')
  const [params] = useSearchParams()
  const topics = useStore((s) => s.topics)
  const doneCount = ALL_INDEXED.filter((t) => topics[t.id]?.done).length

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase()
    if (needle.length < 2) return []
    return ALL_INDEXED.filter((t) => `${t.title} ${t.detail} ${t.home.label}`.toLowerCase().includes(needle)).slice(0, 40)
  }, [q])

  // Old links used /learn?r=sd
  const legacy = roadmapById(params.get('r'))
  if (legacy) return <Navigate to={`/learn/${legacy.id}`} replace />

  return (
    <div className="page">
      <PageBar crumbs={[HOME, { label: 'Learn' }]} />
      <header className="page-head">
        <h1>Learn</h1>
        <p className="muted small" style={{ maxWidth: '62ch' }}>
          Open a roadmap to see its steps in order. Every topic has what to learn, picked resources, interview questions, and space for your own links and notes.{' '}
          {doneCount} of {ALL_INDEXED.length} topics done.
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
          placeholder="Search every roadmap, like KV cache or VPC"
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
        <section className="section">
          <h2>Roadmaps</h2>
          <p className="small muted section-hint">Your plan is the one Today and the Week planner follow. Change it on Today or in Settings.</p>
          <RoadmapCards />
        </section>
      )}
    </div>
  )
}
