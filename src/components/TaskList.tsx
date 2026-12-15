import { ArrowRight, Trash2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ALL_TOPICS } from '../data/subjects'
import { addDays } from '../lib/date'
import { addTask, deleteTask, moveTask, updateTask, useStore, type Task } from '../store'
import { Check, toast } from './ui'

const EMPTY: Task[] = []

export function fmtMinutes(m: number) {
  if (!m) return ''
  const h = Math.floor(m / 60)
  const r = m % 60
  return h ? (r ? `${h} h ${r} min` : `${h} h`) : `${r} min`
}

export function TaskList({ date, compact }: { date: string; compact?: boolean }) {
  const tasks = useStore((s) => s.tasks[date] ?? EMPTY)
  return (
    <div className="rows" style={compact ? { borderTop: 0 } : undefined}>
      {tasks.map((t) => (
        <TaskRow key={t.id} date={date} task={t} />
      ))}
      <AddTask date={date} />
    </div>
  )
}

function TaskRow({ date, task }: { date: string; task: Task }) {
  const topic = task.topicId ? ALL_TOPICS.find((t) => t.id === task.topicId) : undefined
  return (
    <div className={`row${task.done ? ' is-done' : ''}`}>
      <Check on={task.done} onClick={() => updateTask(date, task.id, { done: !task.done })} label={`Mark "${task.title}" done`} />
      <div className="grow">
        <div className="title">{task.title}</div>
        <div className="tiny muted">
          {[task.minutes ? fmtMinutes(task.minutes) : null].filter(Boolean).join(' · ')}
          {topic && (
            <>
              {task.minutes ? ' · ' : ''}
              <Link to={`/s/${topic.subjectId}?topic=${topic.id}`}>{topic.subjectShort} resources</Link>
            </>
          )}
        </div>
      </div>
      <div className="row-actions">
        <button
          type="button"
          className="btn ghost icon"
          aria-label="Move to next day"
          title="Move to next day"
          onClick={() => {
            moveTask(date, addDays(date, 1), task.id)
            toast('Moved to the next day')
          }}
        >
          <ArrowRight size={16} />
        </button>
        <button type="button" className="btn ghost icon" aria-label="Delete task" title="Delete task" onClick={() => deleteTask(date, task.id)}>
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  )
}

function AddTask({ date }: { date: string }) {
  const [title, setTitle] = useState('')
  const [minutes, setMinutes] = useState('60')
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const v = title.trim()
    if (!v) return
    addTask(date, { title: v, minutes: Number(minutes) || undefined, source: 'user' })
    setTitle('')
  }
  return (
    <form className="inline-form" onSubmit={submit} style={{ paddingTop: 12 }}>
      <label className="sr-only" htmlFor={`add-${date}`}>
        New task
      </label>
      <input id={`add-${date}`} className="field" placeholder="Add a task" value={title} onChange={(e) => setTitle(e.target.value)} />
      <label className="sr-only" htmlFor={`min-${date}`}>
        Time
      </label>
      <select id={`min-${date}`} className="field" value={minutes} onChange={(e) => setMinutes(e.target.value)}>
        <option value="0">No time</option>
        <option value="30">30 min</option>
        <option value="60">1 h</option>
        <option value="90">1.5 h</option>
        <option value="120">2 h</option>
        <option value="180">3 h</option>
        <option value="240">4 h</option>
      </select>
      <button className="btn" type="submit" disabled={!title.trim()}>
        Add
      </button>
    </form>
  )
}
