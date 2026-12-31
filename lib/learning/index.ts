import type { LearningModule, Track } from './types'
import { HANDBOOK_MODULES } from './handbook'
import { TRAINING_MODULES } from './training'
import { ONTHEJOB_MODULES } from './onthejob'

export * from './types'

export const TRACKS: Track[] = [
  {
    id: 'training',
    title: 'Cannabis & Customer Training',
    tagline: 'Products, compliance, and service — Training Manual Tabs 1–11.',
    icon: 'ti-plant',
    color: '#3a7b3c',
    modules: TRAINING_MODULES,
  },
  {
    id: 'onthejob',
    title: 'On the Job',
    tagline: 'Store policies, SOPs, and refreshers for as long as you\'re here.',
    icon: 'ti-tools',
    color: '#f37029',
    modules: ONTHEJOB_MODULES.filter(m => m.track === 'onthejob'),
  },
  {
    id: 'handbook',
    title: 'Employee Handbook',
    tagline: 'Completed during onboarding on your Passport. Come back anytime to review, and for yearly refreshers.',
    icon: 'ti-book',
    color: '#387dac',
    modules: HANDBOOK_MODULES,
  },
  {
    id: 'leads',
    title: 'Vault & Closing Training',
    tagline: 'Unlocks when an Admin activates your Inventory Room, Inventory Audit, Receiving, or Closing passport.',
    icon: 'ti-key',
    color: '#7b5ea7',
    modules: ONTHEJOB_MODULES.filter(m => m.track === 'leads'),
  },
]

/** Modules tied to an add-on passport are visible only when it's active for this person (Leads/Admins always see them). */
export function canSeeModule(mod: LearningModule, role?: string, activePassports?: Set<string>): boolean {
  if (!mod.passport) return true
  if (role === 'Lead' || role === 'Admin') return true
  return !!activePassports?.has(mod.passport)
}

export function visibleTracks(role?: string, activePassports?: Set<string>): Track[] {
  return TRACKS
    .map(t => ({ ...t, modules: t.modules.filter(m => canSeeModule(m, role, activePassports)) }))
    .filter(t => t.modules.length > 0)
}

export function visibleModules(role?: string, activePassports?: Set<string>): LearningModule[] {
  return visibleTracks(role, activePassports).flatMap(t => t.modules)
}

export const ALL_MODULES: LearningModule[] = TRACKS.flatMap(t => t.modules)

export function getModule(id: string): LearningModule | undefined {
  return ALL_MODULES.find(m => m.id === id)
}

export function getTrack(id: string): Track | undefined {
  return TRACKS.find(t => t.id === id)
}

export interface ProgressRow {
  team_member_id: string
  module_id: string
  best_score: number
  attempts: number
  passed_at: string | null
}

/** passed = has a passing score that hasn't expired (for refresher modules) */
export function moduleStatus(mod: LearningModule, row?: ProgressRow): 'new' | 'started' | 'passed' | 'refresh' {
  if (!row) return 'new'
  if (!row.passed_at) return 'started'
  if (mod.refreshMonths) {
    const due = new Date(row.passed_at)
    due.setMonth(due.getMonth() + mod.refreshMonths)
    if (due.getTime() < Date.now()) return 'refresh'
  }
  return 'passed'
}

export function refreshDueDate(mod: LearningModule, row?: ProgressRow): Date | null {
  if (!mod.refreshMonths || !row?.passed_at) return null
  const due = new Date(row.passed_at)
  due.setMonth(due.getMonth() + mod.refreshMonths)
  return due
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
