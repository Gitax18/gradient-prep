export type ResourceKind = 'youtube' | 'udemy' | 'blog' | 'docs' | 'course' | 'repo' | 'paper' | 'pdf'

export interface Resource {
  kind: ResourceKind
  title: string
  url: string
  note?: string
}

export interface Topic {
  id: string
  title: string
  detail: string
  /** For sprint days: ISO date the topic is scheduled for */
  date?: string
  /** For sprint days: what should exist by night */
  output?: string
  /** Extra search phrase for the auto search links (defaults to title) */
  query?: string
  resources?: Resource[]
  /** Interview questions to practise; real reports are tagged with where they were asked */
  questions?: string[]
}

export interface Subject {
  id: string
  title: string
  short: string
  when: string
  /** ISO dates bounding the main focus window, used for "current focus" */
  start: string
  end: string
  summary: string
  doneWhen?: string
  skip?: string
  resources: Resource[]
  topics: Topic[]
  questions?: string[]
  frame?: string[]
}

export type ChapterPriority = 'now' | 'core' | 'later' | 'skim' | 'skip'

export interface Chapter {
  id: string
  num: string
  title: string
  priority: ChapterPriority
  focus: string
  subject?: string
}

export interface Book {
  id: string
  title: string
  authors: string
  edition: string
  url: string
  /** Direct link to your own copy (e.g. a Google Drive file) */
  copy?: string
  /** The book is in the shared Drive books folder */
  inDrive?: boolean
  why: string
  note?: string
  chapters: Chapter[]
}

/** One step of a self-paced roadmap. */
export interface Stage {
  id: string
  title: string
  why: string
  topicIds: string[]
  build: string
  resources?: Resource[]
  /** Sprint days only: the date this stage is scheduled for */
  date?: string
}

/** Shorthand used by the roadmap data files. */
export function topic(id: string, title: string, detail: string, extra: Partial<Topic> = {}): Topic {
  return { id, title, detail, ...extra }
}
