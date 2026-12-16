import { SUBJECTS } from './subjects'
import { AI_STAGES, AI_TOPICS } from './tracks/ai'
import { AWS_STAGES, AWS_TOPICS } from './tracks/aws'
import { SAFETY_STAGES, SAFETY_TOPICS } from './tracks/safety'
import { SD_STAGES, SD_TOPICS } from './tracks/sysdesign'
import type { Stage, Topic } from './types'

export type { Stage } from './types'

/** The four roadmaps shown on the Learn tab. */
export type RoadmapId = 'eval' | 'safety' | 'ai' | 'sd' | 'aws'

export interface Roadmap {
  id: RoadmapId
  title: string
  /** One line for the widget */
  blurb: string
  /** What a step is called on this roadmap */
  unit: 'Subject' | 'Stage' | 'Step' | 'Day'
  /** How to use this roadmap, shown at the top of its screen */
  how: string
  /** The roadmaps that can drive Today and the Week planner */
  track?: 'general' | 'eval' | 'safety'
  /** Self-paced roadmaps have stages; the eval plan uses dated subjects instead */
  stages?: Stage[]
}

export const ROADMAPS: Roadmap[] = [
  {
    id: 'ai',
    title: 'AI engineering',
    blurb: 'From zero to AI engineer, at your own pace',
    how: 'Start at stage 1 even if you know some Python: skim what you know and tick it off. Each stage ends with a small project to build.',
    unit: 'Stage',
    track: 'general',
    stages: AI_STAGES,
  },
  {
    id: 'sd',
    title: 'System design',
    blurb: 'From networking basics to designing ChatGPT',
    how: 'Work through the steps in order. Topics include interview questions; the company is named when a question comes from a public interview report.',
    unit: 'Step',
    stages: SD_STAGES,
  },
  {
    id: 'aws',
    title: 'AWS',
    blurb: 'From a safe account to certified and deployed',
    how: 'Learn by building in your own AWS account. Set a billing alert in step 1 before you launch anything.',
    unit: 'Step',
    stages: AWS_STAGES,
  },
  {
    id: 'eval',
    title: 'AI eval interview',
    blurb: 'Dated sprint for an AI evaluation engineer interview on 28 Dec',
    how: 'A dated plan built around one AI evaluation engineer interview (28 Dec), then internships and placements. Subjects marked Now are the ones to work on this week.',
    unit: 'Subject',
    track: 'eval',
  },
  {
    id: 'safety',
    title: 'AI safety interview',
    blurb: '12-day sprint for an AI safety engineer interview on 28 Dec',
    how: 'Twelve days, one per day, built from an AI safety engineer job description, with the interview on 28 Dec. You attack and defend one small app all sprint. Plan for about 6–7 hours a day.',
    unit: 'Day',
    track: 'safety',
    stages: SAFETY_STAGES,
  },
]

/** "Stage 3", "Step 3", "Day 3"; extra stages after a sprint have no number. */
export function stageLabel(r: Roadmap, index: number, stage: Stage) {
  if (r.unit === 'Day' && !stage.date) return 'After'
  return `${r.unit} ${index + 1}`
}

export const roadmapById = (id: string | null | undefined) => ROADMAPS.find((r) => r.id === id)

/** The AI engineering roadmap is the default self-paced plan (Today, Week planner). */
export const STAGES = AI_STAGES

const ALL_STAGES: { stage: Stage; roadmap: Roadmap }[] = ROADMAPS.flatMap((r) => (r.stages ?? []).map((stage) => ({ stage, roadmap: r })))

/** Every topic in the app, with the place it lives. */
export interface IndexedTopic extends Topic {
  home: { kind: 'subject' | 'extra'; id: string; label: string }
}

const index = new Map<string, IndexedTopic>()
for (const s of SUBJECTS) for (const t of s.topics) index.set(t.id, { ...t, home: { kind: 'subject', id: s.id, label: s.short } })
for (const t of [...AI_TOPICS, ...SD_TOPICS, ...AWS_TOPICS, ...SAFETY_TOPICS]) {
  const found = ALL_STAGES.find(({ stage }) => stage.topicIds.includes(t.id))
  index.set(t.id, { ...t, home: { kind: 'extra', id: found?.stage.id ?? 'ai-start', label: found ? `${found.roadmap.title} · ${found.stage.title}` : 'Roadmap' } })
}

export const topicById = (id: string) => index.get(id)
export const ALL_INDEXED = Array.from(index.values())
export const stageById = (id: string) => ALL_STAGES.find((s) => s.stage.id === id)?.stage
export const roadmapOfStage = (id: string) => ALL_STAGES.find((s) => s.stage.id === id)?.roadmap
export const stageTopics = (s: Stage) => s.topicIds.map((id) => index.get(id)).filter((t): t is IndexedTopic => !!t)
export const roadmapTopics = (r: Roadmap) =>
  r.stages ? r.stages.flatMap(stageTopics) : SUBJECTS.flatMap((s) => s.topics.map((t) => index.get(t.id)!).filter(Boolean))
