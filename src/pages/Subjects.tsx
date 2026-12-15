import { Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { RoadmapPicker, StageLedger, SubjectLedger } from '../components/lists'
import { TopicRow } from '../components/nav'
import { ALL_INDEXED, roadmapById, type RoadmapId } from '../data/roadmap'
import { todayISO } from '../lib/date'
import { setSettings, useStore } from '../store'
import { currentFocusIds } from './Today'

const HOW: Record<RoadmapId, string> = {
  eval: 'A dated plan built around one AI evaluation engineer interview (28 Dec), then internships and placements. Subjects marked Now are the ones to work on this week.',
  safety: 'Twelve days, one stage per day, built from an AI safety engineer job description, with the interview on 28 Dec. You attack and defend one small app all sprint. Plan for about 6–7 hours a day.',
  ai: 'Start at stage 1 even if you know some Python: skim what you know and tick it off. Each stage ends with a small project to build.',
  sd: 'Work through the steps in order. Topics include questions people were asked in real interviews; the company is named when the question comes from a public interview report.',
  aws: 'Learn by building in your own AWS account. Set a billing alert in step 1 before you launch anything.',
}

export default function Learn() {
  const [q, setQ] = useState('')
  const [params, setParams] = useSearchParams()
  const track = useStore((s) => s.settings.track)
  const topics = useStore((s) => s.topics)
  const fallback: RoadmapId = track === 'eval' ? 'eval' : track === 'safety' ? 'safety' : 'ai'
  const roadmap = roadmapById(params.get('r')) ?? roadmapById(fallback)!
  const doneCount = ALL_INDEXED.filter((t) => topics[t.id]?.done).length

  const select = (id: RoadmapId) => {
    setParams({ r: id }, { replace: true })
    // The two main plans also drive Today and the Week planner.
    if (id === 'eval') setSettings({ track: 'eval' })
    if (id === 'ai') setSettings({ track: 'general' })
    if (id === 'safety') setSettings({ track: 'safety' })
  }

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
          Pick a roadmap, then open any topic to see what to learn, picked resources, interview questions, your own links and notes. {ALL_INDEXED.length} topics in all,{' '}
          {doneCount} done.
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
        <>
          <RoadmapPicker selected={roadmap.id} onSelect={select} />
          <section className="section">
            <h2>{roadmap.title}</h2>
            <p className="small muted" style={{ maxWidth: '66ch' }}>
              {HOW[roadmap.id]}
            </p>
            {roadmap.stages ? <StageLedger stages={roadmap.stages} /> : <SubjectLedger focusIds={currentFocusIds(todayISO())} />}
          </section>
        </>
      )}
    </div>
  )
}
