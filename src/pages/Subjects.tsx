import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { SubjectWidget } from '../components/SubjectWidget'
import { Check } from '../components/ui'
import { ALL_TOPICS, SUBJECTS } from '../data/subjects'
import { todayISO } from '../lib/date'
import { toggleTopic, useStore } from '../store'
import { currentFocusIds } from './Today'

export default function Subjects() {
  const [q, setQ] = useState('')
  const topics = useStore((s) => s.topics)
  const focusIds = currentFocusIds(todayISO())
  const allDone = ALL_TOPICS.filter((t) => topics[t.id]?.done).length

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase()
    if (needle.length < 2) return []
    return ALL_TOPICS.filter((t) => `${t.title} ${t.detail} ${t.subjectShort}`.toLowerCase().includes(needle)).slice(0, 40)
  }, [q])

  return (
    <div className="page">
      <header className="page-head">
        <h1>Subjects</h1>
        <p className="muted">
          {SUBJECTS.length} subjects, {ALL_TOPICS.length} topics. {allDone} done so far. Every topic has verified picks plus one-tap searches on YouTube, Udemy and blogs.
        </p>
      </header>

      <div className="search">
        <Search size={18} />
        <label className="sr-only" htmlFor="topic-search">
          Search topics
        </label>
        <input
          id="topic-search"
          className="field"
          type="search"
          placeholder="Search topics, like KV cache or Cohen's kappa"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      {q.trim().length >= 2 ? (
        <section className="section">
          <p className="small muted">{results.length ? `${results.length} matching topics` : 'No topics match. Try a shorter word.'}</p>
          <div className="rows">
            {results.map((t) => (
              <div key={t.id} className={`row${topics[t.id]?.done ? ' is-done' : ''}`}>
                <Check on={!!topics[t.id]?.done} onClick={() => toggleTopic(t.id)} label={`Mark ${t.title} done`} />
                <div className="grow">
                  <Link to={`/s/${t.subjectId}?topic=${t.id}`} className="title" style={{ textDecoration: 'none' }}>
                    {t.title}
                  </Link>
                  <div className="small muted">{t.subjectShort} · {t.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : (
        <div className="widgets">
          {SUBJECTS.map((s) => (
            <SubjectWidget key={s.id} subject={s} focus={focusIds.includes(s.id)} />
          ))}
        </div>
      )}
    </div>
  )
}
