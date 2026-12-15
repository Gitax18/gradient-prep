import { STAGES, type Stage } from '../data/roadmap'
import { SUBJECTS } from '../data/subjects'
import type { Subject } from '../data/types'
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

function StageRow({ stage, index, current }: { stage: Stage; index: number; current: boolean }) {
  const { done, total, next } = useStageProgress(stage)
  return (
    <LedgerRow to={`/r/${stage.id}`} index={index} title={stage.title} next={next?.title} done={done} total={total} flag={current ? 'You are here' : undefined} />
  )
}

export function StageLedger({ currentId }: { currentId?: string }) {
  return (
    <div className="ledger">
      {STAGES.map((s, i) => (
        <StageRow key={s.id} stage={s} index={i + 1} current={s.id === currentId} />
      ))}
    </div>
  )
}
