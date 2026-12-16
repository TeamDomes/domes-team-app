// Learning Zone content types.
// Lesson bodies use a tiny markup: blank line = new paragraph, "- " = bullet,
// "> " = callout, **bold**. Rendered by components/learning/Lesson.tsx.

export type TrackId = 'handbook' | 'training' | 'onthejob'

export interface QuizQuestion {
  q: string
  options: string[]
  answer: number // index into options
  why: string // shown after the quiz is graded
}

export interface LessonSection {
  heading: string
  body: string
}

export interface Acknowledgment {
  docId: string // stored with the signature, include the policy version/date
  title: string
  text: string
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
