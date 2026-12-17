// Learning Zone content types.
// Lesson bodies use a tiny markup: blank line = new paragraph, "- " = bullet,
// "> " = callout, **bold**. Rendered by components/learning/Lesson.tsx.

export type TrackId = 'handbook' | 'training' | 'onthejob' | 'leads'

export interface QuizQuestion {
  q: string
  options: string[]
  answer: number // index into options
  why: string // shown after the quiz is graded
}

export interface SourceRef {
  label: string // e.g. '§4.3 Attendance'
  page: number // PDF page in the source document
}

export interface LessonSection {
  heading: string
  body: string
  refs?: SourceRef[] // links to the official document this section summarizes
}

export interface Acknowledgment {
  docId: string // stored with the signature, include the policy version/date
  title: string
  text: string
  fullDocUrl?: string // if set, the full document must be opened before signing
  fullDocTitle?: string
}

export interface LearningModule {
  id: string
  track: TrackId
  title: string
  minutes: number
  icon: string // tabler icon class, e.g. 'ti-book'
  summary: string
  source: string // where the content comes from, shown to the learner
  sections: LessonSection[]
  quiz: QuizQuestion[]
  refreshMonths?: number // ongoing training: quiz must be re-passed this often
  audience?: string // e.g. 'Team Leads' (informational, not enforced)
  passport?: string // add-on passport id; module is visible only when that passport is active (or to Leads/Admins)
  acknowledgment?: Acknowledgment
}

export interface Track {
  id: TrackId
  title: string
  tagline: string
  icon: string
  color: string
  modules: LearningModule[]
}

export const PASS_PERCENT = 80
