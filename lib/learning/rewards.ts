import { supabase } from '@/lib/supabase'
import { awardPoints, POINTS } from '@/lib/points'
import { TRACKS, ALL_MODULES, type LearningModule, type ProgressRow } from './index'

// Learning Zone gamification: real DomeZapp points (exempt from the weekly cap),
// plus levels and badges computed from those points and from progress.

export const LEARN_ACTIVITIES = ['learn_module', 'learn_perfect', 'learn_track', 'learn_refresher'] as const

export interface LearnPointRow { team_member_id: string; points: number; activity: string; source_id: string | null }

export const LEVELS = [
  { name: 'Seed', min: 0, icon: 'ti-circle-dot' },
  { name: 'Sprout', min: 250, icon: 'ti-seeding' },
  { name: 'Vegging', min: 750, icon: 'ti-plant' },
  { name: 'Flowering', min: 1500, icon: 'ti-flower' },
  { name: 'Harvest', min: 2250, icon: 'ti-plant-2' },
  { name: 'Connoisseur', min: 3000, icon: 'ti-crown' },
]

export function levelFor(points: number) {
  let i = 0
  while (i + 1 < LEVELS.length && points >= LEVELS[i + 1].min) i++
  const cur = LEVELS[i]
  const next = LEVELS[i + 1]
  const pct = next ? Math.round(((points - cur.min) / (next.min - cur.min)) * 100) : 100
  return { ...cur, next, pct }
}

export interface Badge { id: string; name: string; icon: string; color: string; desc: string; earned: boolean }

export function badgesFor(passed: Set<string>, progress: ProgressRow[], pts: LearnPointRow[]): Badge[] {
  const done = (trackId: string) => TRACKS.find(t => t.id === trackId)!.modules.every(m => passed.has(m.id))
  const perfects = pts.filter(p => p.activity === 'learn_perfect').length
  return [
    { id: 'first', name: 'First Steps', icon: 'ti-shoe', color: '#7b5ea7', desc: 'Pass your first module', earned: progress.some(p => p.passed_at) },
    { id: 'handbook', name: 'Handbook Hero', icon: 'ti-book', color: '#387dac', desc: 'Pass every Employee Handbook module', earned: done('handbook') },
    { id: 'training', name: 'Cannabis Scholar', icon: 'ti-plant', color: '#3a7b3c', desc: 'Pass all Cannabis & Customer Training', earned: done('training') },
    { id: 'onthejob', name: 'Floor Pro', icon: 'ti-tools', color: '#f37029', desc: 'Pass every On the Job module', earned: done('onthejob') },
    { id: 'perfect', name: 'Perfectionist', icon: 'ti-target-arrow', color: '#d32f2f', desc: 'Score 100% on 5 modules', earned: perfects >= 5 },
    { id: 'refresh', name: 'Always Current', icon: 'ti-refresh', color: '#c8a84e', desc: 'Complete a yearly refresher', earned: pts.some(p => p.activity === 'learn_refresher') },
  ]
}

export async function loadLearnPoints(memberId?: string): Promise<LearnPointRow[]> {
  const out: LearnPointRow[] = []
  for (let from = 0; ; from += 1000) {
    let q = supabase.from('points_log').select('team_member_id, points, activity, source_id').in('activity', LEARN_ACTIVITIES as unknown as string[])
    if (memberId) q = q.eq('team_member_id', memberId)
    const { data, error } = await q.range(from, from + 999)
    if (error) throw new Error('Could not load Learning Zone points: ' + error.message)
    out.push(...((data || []) as LearnPointRow[]))
    if (!data || data.length < 1000) return out
  }
}

export interface Earned { label: string; points: number }

/**
 * Award points after a quiz attempt. Call with the progress row as it was BEFORE this attempt
 * and the set of passed module ids AFTER it. Returns what was newly earned (for the celebration).
 */
export async function awardForQuiz(opts: {
  memberId: string
  mod: LearningModule
  pct: number
  passed: boolean
  before: ProgressRow | null
  wasDue: boolean // module was a refresher that had come due
  passedAfter: Set<string>
}): Promise<Earned[]> {
  const { memberId, mod, pct, passed, before, wasDue, passedAfter } = opts
  if (!passed) return []
  const mine = await loadLearnPoints(memberId)
  const has = (activity: string, src: string) => mine.some(p => p.activity === activity && p.source_id === src)
  const earned: Earned[] = []

  if (!has('learn_module', mod.id)) {
    await awardPoints(memberId, POINTS.LEARN_MODULE_PASS, 'learn_module', mod.id)
    earned.push({ label: `Passed ${mod.title}`, points: POINTS.LEARN_MODULE_PASS })
  } else if (wasDue && before?.passed_at) {
    const src = `${mod.id}:${new Date().toISOString().slice(0, 10)}`
    if (!has('learn_refresher', src)) {
      await awardPoints(memberId, POINTS.LEARN_REFRESHER, 'learn_refresher', src)
      earned.push({ label: 'Yearly refresher complete', points: POINTS.LEARN_REFRESHER })
    }
  }
  if (pct === 100 && !has('learn_perfect', mod.id)) {
    await awardPoints(memberId, POINTS.LEARN_PERFECT, 'learn_perfect', mod.id)
    earned.push({ label: 'Perfect score!', points: POINTS.LEARN_PERFECT })
  }
  const track = TRACKS.find(t => t.id === mod.track)!
  if (track.modules.every(m => passedAfter.has(m.id)) && !has('learn_track', track.id)) {
    await awardPoints(memberId, POINTS.LEARN_TRACK_COMPLETE, 'learn_track', track.id)
    earned.push({ label: `${track.title} complete!`, points: POINTS.LEARN_TRACK_COMPLETE })
  }
  return earned
}

export const MAX_LEARN_POINTS = ALL_MODULES.length * (POINTS.LEARN_MODULE_PASS + POINTS.LEARN_PERFECT) + TRACKS.length * POINTS.LEARN_TRACK_COMPLETE
