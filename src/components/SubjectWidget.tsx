import { stageTopics } from '../data/roadmap'
import type { Stage } from '../data/types'
import type { Subject, Topic } from '../data/types'
import { useStore } from '../store'

export function useProgress<T extends Topic>(topics: T[]) {
  const done = useStore((s) => s.topics)
  const count = topics.filter((t) => done[t.id]?.done).length
  const next = topics.find((t) => !done[t.id]?.done)
  return { done: count, total: topics.length, next }
}

export function useSubjectProgress(subject: Subject) {
  return useProgress(subject.topics)
}

export function useStageProgress(stage: Stage) {
  return useProgress(stageTopics(stage))
}
