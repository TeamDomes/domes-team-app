import { supabase } from '@/lib/supabase'
import { ALL_MODULES, moduleStatus, type ProgressRow } from './index'
import { ALL_PASSPORT_TASKS, type PassportTask } from './passport'

export interface Stamp {
  team_member_id: string
  task_id: string
  signed_by: string | null
  signed_by_name: string | null
  notes: string | null
  stamped_at: string
}

export interface Ack {
  team_member_id: string
  doc_id: string
  typed_name: string
  signed_at: string
}

export interface Assignment {
  team_member_id: string
  passport_id: string
  activated_by_name: string | null
  activated_at: string
}

export const activeSet = (rows: Assignment[]) => new Set(rows.map(r => r.passport_id))

export interface Me {
  id: string
  full_name: string
  first_name?: string
  role: string
  type?: string
  hire_date?: string
  is_active?: boolean
}

export const isTrainer = (role?: string) => role === 'Admin' || role === 'Lead'

export async function loadMe(): Promise<Me | null> {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null
  const { data } = await supabase.from('team').select('*').eq('email', user.email).single()
  return (data as Me) || null
}

export async function loadLearnerData(memberId: string) {
  const [p, s, a, pa] = await Promise.all([
    supabase.from('learning_progress').select('*').eq('team_member_id', memberId),
    supabase.from('passport_stamps').select('*').eq('team_member_id', memberId),
    supabase.from('learning_acknowledgments').select('*').eq('team_member_id', memberId),
    supabase.from('passport_assignments').select('*').eq('team_member_id', memberId),
  ])
  if (p.error) throw new Error('Could not load training progress: ' + p.error.message)
  if (s.error) throw new Error('Could not load passport: ' + s.error.message)
  if (a.error) throw new Error('Could not load acknowledgments: ' + a.error.message)
  if (pa.error) throw new Error('Could not load add-on passports (has passport-addons.sql been run?): ' + pa.error.message)
  return {
    progress: (p.data || []) as ProgressRow[],
    stamps: (s.data || []) as Stamp[],
    acks: (a.data || []) as Ack[],
    assignments: (pa.data || []) as Assignment[],
  }
}

/** Passed (and not expired) module ids */
export function passedSet(progress: ProgressRow[]): Set<string> {
  const byId = new Map(progress.map(r => [r.module_id, r]))
  return new Set(ALL_MODULES.filter(m => moduleStatus(m, byId.get(m.id)) === 'passed').map(m => m.id))
}

/** A task stamps automatically when every listed module is passed and any acknowledgments on them are signed. */
export function autoStamped(task: PassportTask, passed: Set<string>, acks: Ack[]): boolean {
  if (!task.autoModules?.length) return false
  const signed = new Set(acks.map(a => a.doc_id))
  return task.autoModules.every(id => {
    if (!passed.has(id)) return false
    const mod = ALL_MODULES.find(m => m.id === id)
    return !mod?.acknowledgment || signed.has(mod.acknowledgment.docId)
  })
}

export function passportCount(stamps: Stamp[], passed: Set<string>, acks: Ack[]) {
  const stamped = new Set(stamps.map(s => s.task_id))
  const done = ALL_PASSPORT_TASKS.filter(t => stamped.has(t.id) || autoStamped(t, passed, acks)).length
  return { done, total: ALL_PASSPORT_TASKS.length }
}
