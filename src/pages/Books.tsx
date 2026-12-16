import { BookOpen, ExternalLink } from 'lucide-react'
import { HOME, PageBar } from '../components/nav'
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Check, Tally } from '../components/ui'
import { BOOKS, BOOKS_FOLDER, PRIORITY_LABEL } from '../data/books'
import { subjectById } from '../data/subjects'
import type { ChapterPriority } from '../data/types'
import { toggleChapter, useStore } from '../store'

const FILTERS: { id: 'all' | ChapterPriority; label: string }[] = [
  { id: 'all', label: 'All chapters' },
  { id: 'now', label: PRIORITY_LABEL.now },
  { id: 'core', label: PRIORITY_LABEL.core },
  { id: 'later', label: PRIORITY_LABEL.later },
  { id: 'skim', label: PRIORITY_LABEL.skim },
  { id: 'skip', label: PRIORITY_LABEL.skip },
]

export default function Books() {
  const [params, setParams] = useSearchParams()
  const bookId = params.get('book') ?? BOOKS[0].id
  const book = BOOKS.find((b) => b.id === bookId) ?? BOOKS[0]
  const [filter, setFilter] = useState<'all' | ChapterPriority>('all')
  const read = useStore((s) => s.chapters)

  const readable = book.chapters.filter((c) => c.priority !== 'skip')
  const readCount = readable.filter((c) => read[c.id]).length
  const shown = book.chapters.filter((c) => filter === 'all' || c.priority === filter)

  return (
    <div className="page">
      <PageBar crumbs={[HOME, { label: 'Books', to: '/books' }, { label: book.title }]} />
      <header className="page-head">
        <h1>Books index</h1>
        <p className="muted">You don't need to read these books cover to cover. Pick a book below: each chapter is marked by how useful it is, with what to take from it. Filter by priority, and tick a chapter when you finish it.</p>
      </header>

      <div className="book-picker">
        <label htmlFor="book-select" className="small muted">
          Book
        </label>
        <select id="book-select" className="field book-select" value={book.id} onChange={(e) => setParams({ book: e.target.value })}>
          {BOOKS.map((b) => {
            const worth = b.chapters.filter((c) => c.priority !== 'skip')
            const doneN = worth.filter((c) => read[c.id]).length
            return (
              <option key={b.id} value={b.id}>
                {b.title} ({doneN}/{worth.length} read)
              </option>
            )
          })}
        </select>
      </div>

      <section className="book-head">
        <h2>{book.title}</h2>
        <p className="small muted">
          {book.authors} · {book.edition} ·{' '}
          <a href={book.url} target="_blank" rel="noreferrer">
            Publisher page <ExternalLink size={12} />
          </a>
        </p>
        <p style={{ maxWidth: '66ch' }}>{book.why}</p>
        {book.note && <p className="small muted" style={{ maxWidth: '66ch' }}>{book.note}</p>}
        {(book.copy || book.inDrive) && (
          <a className="btn primary book-open" href={book.copy ?? BOOKS_FOLDER} target="_blank" rel="noreferrer">
            <BookOpen size={16} /> {book.copy ? 'Open the book' : 'Open in your books folder'}
          </a>
        )}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, marginTop: 6 }}>
          <Tally total={readable.length} done={readCount} size="lg" />
          <span className="small muted">
            {readCount} of {readable.length} chapters worth reading
          </span>
        </div>
      </section>

      <div className="chips scroll" role="group" aria-label="Filter by priority">
        {FILTERS.map((f) => (
          <button key={f.id} className="chip" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
            {f.label}
          </button>
        ))}
      </div>

      <div className="rows">
        {shown.length === 0 && <p className="muted" style={{ padding: '16px 0' }}>No chapters in this group for this book.</p>}
        {shown.map((c) => {
          const subject = c.subject ? subjectById(c.subject) : undefined
          return (
            <div key={c.id} className={`row${read[c.id] ? ' is-done' : ''}`}>
              <Check on={!!read[c.id]} onClick={() => toggleChapter(c.id)} label={`Mark chapter ${c.num} read`} />
              <span className="chapter-num">{c.num}</span>
              <div className="grow">
                <div style={{ display: 'flex', gap: 8, alignItems: 'baseline', flexWrap: 'wrap' }}>
                  <span className="title">{c.title}</span>
                  <span className={`badge ${c.priority}`}>{PRIORITY_LABEL[c.priority]}</span>
                </div>
                <p className="small muted" style={{ marginTop: 4, maxWidth: '70ch' }}>
                  {c.focus}
                  {subject && (
                    <>
                      {' '}
                      <Link to={`/s/${subject.id}`}>{subject.short}</Link>
                    </>
                  )}
                  {!subject && c.subject === 'system-design' && (
                    <>
                      {' '}
                      <Link to="/learn/sd">System design roadmap</Link>
                    </>
                  )}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
