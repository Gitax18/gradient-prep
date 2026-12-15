import { ROADMAPS, roadmapTopics, type Roadmap, type RoadmapId, type Stage } from '../data/roadmap'
import { fmtDay, todayISO } from '../lib/date'
import { SUBJECTS } from '../data/subjects'
import type { Subject } from '../data/types'
import { useStore } from '../store'
import { LedgerRow } from './nav'
import { useStageProgress, useSubjectProgress } from './SubjectWidget'

function SubjectRow({ subject, focus }: { subject: Subject; focus: boolean }) {
  const { done, total, next } = useSubjectProgress(subject)
  return (
    <LedgerRow
      to={`/s/${subject.id}`}
      title={subject.title}
      meta={subject.when}
      next={next?.title}
      done={done}
      total={total}
      flag={focus ? 'Now' : undefined}
    />
  )
}

export function SubjectLedger({ focusIds }: { focusIds: string[] }) {
  const ordered = [...SUBJECTS].sort((a, b) => Number(focusIds.includes(b.id)) - Number(focusIds.includes(a.id)))
  return (
    <div className="ledger">
      {ordered.map((s) => (
        <SubjectRow key={s.id} subject={s} focus={focusIds.includes(s.id)} />
      ))}
    </div>
  )
}

function StageRow({ stage, index, current, flag = 'You are here' }: { stage: Stage; index: number; current: boolean; flag?: string }) {
  const { done, total, next } = useStageProgress(stage)
  return (
    <LedgerRow
      to={`/r/${stage.id}`}
      index={stage.date || !stage.title.startsWith('After') ? index : undefined}
      title={stage.title}
      meta={stage.date ? fmtDay(stage.date) : undefined}
      next={next?.title}
      done={done}
      total={total}
      flag={current ? flag : undefined}
    />
  )
}

/** First stage that still has unfinished topics. */
function useCurrentStageId(stages: Stage[]) {
  const done = useStore((s) => s.topics)
  return stages.find((st) => st.topicIds.some((id) => !done[id]?.done))?.id
}

export function StageLedger({ stages }: { stages: Stage[] }) {
  const firstOpen = useCurrentStageId(stages)
  const today = todayISO()
  // On a dated sprint, mark today's day; elsewhere, the first stage with work left.
  const dated = stages.some((s) => s.date)
  const currentId = dated ? stages.find((s) => s.date === today)?.id : firstOpen
  return (
    <div className="ledger">
      {stages.map((s, i) => (
        <StageRow key={s.id} stage={s} index={i + 1} current={s.id === currentId} flag={dated ? 'Today' : undefined} />
      ))}
    </div>
  )
}

function useRoadmapProgress(r: Roadmap) {
  const done = useStore((s) => s.topics)
  const topics = roadmapTopics(r)
  return { done: topics.filter((t) => done[t.id]?.done).length, total: topics.length }
}

function RoadmapCard({ r, selected, onSelect }: { r: Roadmap; selected: boolean; onSelect: (id: RoadmapId) => void }) {
  const { done, total } = useRoadmapProgress(r)
  const pct = total ? Math.round((done / total) * 100) : 0
  const count = r.unit === 'Day' ? `${r.stages!.filter((s) => s.date).length} days` : r.stages ? `${r.stages.length} ${r.unit.toLowerCase()}s` : `${SUBJECTS.length} subjects`
  return (
    <button className="roadmap-card" aria-pressed={selected} onClick={() => onSelect(r.id)}>
      <span className="roadmap-title">{r.title}</span>
      <span className="roadmap-blurb">{r.blurb}</span>
      <span className="roadmap-meter" aria-hidden="true">
        <span style={{ width: `${pct}%` }} />
      </span>
      <span className="roadmap-count">
        {count} · {done}/{total} topics
      </span>
    </button>
  )
}

/** The four roadmaps as selectable widgets. */
export function RoadmapPicker({ selected, onSelect }: { selected: RoadmapId; onSelect: (id: RoadmapId) => void }) {
  return (
    <div className="roadmap-grid" role="group" aria-label="Choose a roadmap">
      {ROADMAPS.map((r) => (
        <RoadmapCard key={r.id} r={r} selected={r.id === selected} onSelect={onSelect} />
      ))}
    </div>
  )
}
