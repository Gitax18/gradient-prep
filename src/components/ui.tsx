import { Check as CheckIcon, FileText, GraduationCap, FolderGit2, Newspaper, PlaySquare, ScrollText, BookOpen, FileDown } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import type { Resource, ResourceKind } from '../data/types'

export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="var(--accent)" />
      <path
        d="M23.6 10.2A9 9 0 1 0 25 16.4H19"
        fill="none"
        stroke="var(--accent-ink)"
        strokeWidth="3.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16.3" cy="16.4" r="3" fill="var(--marker)" />
    </svg>
  )
}

export function Tally({ total, done, size }: { total: number; done: number; size?: 'lg' }) {
  if (total > 16) {
    return (
      <span className={`tally-meter${size === 'lg' ? ' lg' : ''}`} role="img" aria-label={`${done} of ${total} done`}>
        <span style={{ width: `${total ? (done / total) * 100 : 0}%` }} />
      </span>
    )
  }
  return (
    <div className={`tally${size === 'lg' ? ' lg' : ''}`} role="img" aria-label={`${done} of ${total} done`}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={i < done ? 'on' : ''} />
      ))}
    </div>
  )
}

export function Check({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button type="button" className={`check${on ? ' on' : ''}`} onClick={onClick} aria-pressed={on} aria-label={label}>
      {on && <CheckIcon size={15} strokeWidth={3} />}
    </button>
  )
}

const KIND_ICON: Record<ResourceKind, ReactNode> = {
  youtube: <PlaySquare size={14} />,
  udemy: <GraduationCap size={14} />,
  blog: <Newspaper size={14} />,
  docs: <FileText size={14} />,
  course: <BookOpen size={14} />,
  repo: <FolderGit2 size={14} />,
  paper: <ScrollText size={14} />,
  pdf: <FileDown size={14} />,
}

const KIND_LABEL: Record<ResourceKind, string> = {
  youtube: 'Video',
  udemy: 'Udemy',
  blog: 'Article',
  docs: 'Docs',
  course: 'Course',
  repo: 'GitHub',
  paper: 'Book',
  pdf: 'PDF',
}

export function ResourceLink({ r, onRemove }: { r: Resource; onRemove?: () => void }) {
  return (
    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
      <a className="res" href={r.url} target="_blank" rel="noreferrer" style={{ flex: 1 }}>
        <span className={`kind ${r.kind}`}>{KIND_ICON[r.kind]}</span>
        <span className="name">{r.title}</span>
        <span className="src">{KIND_LABEL[r.kind]}</span>
      </a>
      {onRemove && (
        <button type="button" className="btn ghost small" onClick={onRemove} aria-label={`Remove ${r.title}`}>
          Remove
        </button>
      )}
    </div>
  )
}

export function SearchLinks({ query }: { query: string }) {
  const q = encodeURIComponent(query)
  return (
    <div className="search-links">
      <a href={`https://www.youtube.com/results?search_query=${q}`} target="_blank" rel="noreferrer">
        {KIND_ICON.youtube} YouTube
      </a>
      <a href={`https://www.udemy.com/courses/search/?q=${q}`} target="_blank" rel="noreferrer">
        {KIND_ICON.udemy} Udemy
      </a>
      <a href={`https://www.google.com/search?q=${q}+blog+tutorial`} target="_blank" rel="noreferrer">
        {KIND_ICON.blog} Blogs
      </a>
      <a href={`https://github.com/search?q=${q}&type=repositories`} target="_blank" rel="noreferrer">
        {KIND_ICON.repo} GitHub
      </a>
    </div>
  )
}

export function Modal({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <h3>{title}</h3>
        {children}
      </div>
    </div>
  )
}

/* tiny toast bus */
const TOAST_EVENT = 'gradient-toast'
export function toast(message: string) {
  window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: message }))
}

export function Toaster() {
  const [msg, setMsg] = useState<string | null>(null)
  useEffect(() => {
    let t: number | undefined
    const on = (e: Event) => {
      setMsg((e as CustomEvent<string>).detail)
      window.clearTimeout(t)
      t = window.setTimeout(() => setMsg(null), 2600)
    }
    window.addEventListener(TOAST_EVENT, on)
    return () => window.removeEventListener(TOAST_EVENT, on)
  }, [])
  return msg ? (
    <div className="toast" role="status">
      {msg}
    </div>
  ) : null
}
