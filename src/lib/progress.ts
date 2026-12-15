import { STAGES, stageTopics } from '../data/roadmap'
import { useStore } from '../store'

/** First stage with unfinished topics, and its first unfinished topic. */
export function useCurrentStage() {
  const done = useStore((s) => s.topics)
  for (let i = 0; i < STAGES.length; i++) {
    const topics = stageTopics(STAGES[i])
    const next = topics.find((t) => !done[t.id]?.done)
    if (next) {
      return { stage: STAGES[i], index: i, next, done: topics.filter((t) => done[t.id]?.done).length, total: topics.length }
    }
  }
  return null
}
