import { supabase } from '@/lib/supabase'
import { addDays, isNone, type ShiftNote, drawerText } from '@/lib/shiftNotes'

// Weekly Manager Meeting (30 Percent Rule format). Access is enforced in the database: see manager-meetings.sql.

export interface Commitment { id: string; who: string; what: string; done: '' | 'yes' | 'no'; note: string; by: string }
export interface Concern { id: string; concern: string; answer: string; who: string; by: string }
export interface Problem { id: string; problem: string; times: string; affects: string; ideas: string; what: string; who: string; by: string }

export interface MeetingData {
  in_room: string[]
  facilitator: string
  covering: string
  reset: Record<'ran' | 'missed' | 'stuck' | 'not_stuck', string>
  wins: Record<string, string>
  commitments: Commitment[]
  numbers: Record<string, string>
  staffing: Record<string, string>
  ops: Record<string, string>
  concerns: Concern[]
  problems: Problem[]
  priorities: Record<string, { what: string; by: string }>
  focus: Record<string, string>
}

export interface Meeting {
  id: string
  meeting_date: string
  data: MeetingData
  version: number
  created_by_name: string
  updated_by_name: string
  updated_at: string
  finished_at: string | null
}

export const newProblem = (problem = ''): Problem => ({ id: crypto.randomUUID(), problem, times: '', affects: '', ideas: '', what: '', who: '', by: '' })
export const concernFrom = (n: ShiftNote): Concern => ({ id: n.id, concern: n.team_concerns, answer: '', who: '', by: '' })

export async function loadMeetings(): Promise<Meeting[]> {
  const { data, error } = await supabase.from('manager_meetings').select('*').order('meeting_date', { ascending: false }).range(0, 199)
  if (error) throw new Error(error.message)
  return (data || []) as Meeting[]
}

/** Shift notes since the last meeting (or the past week if there wasn't one) */
export async function loadNotesFor(date: string, prev: Meeting | null): Promise<ShiftNote[]> {
  const { data, error } = await supabase.from('shift_notes').select('*')
    .gte('shift_date', prev?.meeting_date || addDays(date, -7)).lte('shift_date', date)
    .order('shift_date').order('created_at').range(0, 999)
  if (error) throw new Error(error.message)
  return (data || []) as ShiftNote[]
}

/** Numbers the app already has: imported weekly stats, Google reviews and shift-note drawers */
export async function loadNumbers(date: string, notes: ShiftNote[]): Promise<{ values: Record<string, string>; week: string }> {
  const from = addDays(date, -7)
  const [stats, reviews] = await Promise.all([
    supabase.from('weekly_stats').select('week_ending, total_net_sales, total_orders').gte('week_ending', addDays(date, -28)).lte('week_ending', date).range(0, 999),
    supabase.from('google_reviews').select('rating').gte('review_date', from + 'T00:00:00').lte('review_date', date + 'T23:59:59').range(0, 999),
  ])
  const error = stats.error || reviews.error
  if (error) throw new Error(error.message)
  const weeks = new Map<string, { sales: number; orders: number }>()
  for (const s of (stats.data || []) as any[]) {
    const w = weeks.get(s.week_ending) || { sales: 0, orders: 0 }
    w.sales += Number(s.total_net_sales) || 0
    w.orders += Number(s.total_orders) || 0
    weeks.set(s.week_ending, w)
  }
  const [last, before] = [...weeks.keys()].sort().reverse().filter(k => weeks.get(k)!.orders > 0)
  const values: Record<string, string> = { new_reviews: String(reviews.data?.length || 0) }
  if (last) {
    const a = weeks.get(last)!
    values.transactions = a.orders.toLocaleString('en-US')
    values.avg_sale = (a.sales / a.orders).toFixed(2)
    // Only call it a trend if the two imports are consecutive weeks
    if (before && addDays(before, 7) === last) {
      const b = weeks.get(before)!
      const trend = (x: number, y: number) => x > y ? 'Up' : x < y ? 'Down' : 'Same'
      values.guests_trend = trend(a.orders, b.orders)
      values.avg_trend = trend(Math.round(a.sales / a.orders * 100), Math.round(b.sales / b.orders * 100))
    }
  }
  const off = notes.filter(n => !n.drawers_balanced)
  if (notes.length) values.drawers = off.length ? off.map(n => `${n.shift_date.slice(5).replace('-', '/')} ${drawerText(n)}`).join('; ') : 'All balanced'
  return { values, week: last || '' }
}

export async function startMeeting(date: string, prev: Meeting | null): Promise<string> {
  const notes = await loadNotesFor(date, prev)
  const { values } = await loadNumbers(date, notes)
  const answered = new Set((prev?.data.concerns || []).filter(c => c.answer.trim()).map(c => c.id))
  const data: MeetingData = {
    in_room: prev?.data.in_room || [], facilitator: '', covering: '',
    reset: { ran: '', missed: '', stuck: '', not_stuck: '' },
    wins: {},
    commitments: prev ? [
      ...Object.entries(prev.data.priorities).filter(([, p]) => p.what.trim()).map(([who, p]) => ({ id: crypto.randomUUID(), who, what: p.what, done: '' as const, note: '', by: '' })),
      ...prev.data.commitments.filter(c => c.done === 'no').map(c => ({ id: crypto.randomUUID(), who: c.who, what: c.what, done: '' as const, note: '', by: '' })),
    ] : [],
    numbers: values, staffing: {}, ops: {},
    concerns: [
      ...(prev?.data.concerns || []).filter(c => c.concern.trim() && !c.answer.trim()),
      ...notes.filter(n => !isNone(n.team_concerns) && !answered.has(n.id) && !prev?.data.concerns.some(c => c.id === n.id)).map(concernFrom),
    ],
    problems: [], priorities: {},
    focus: {},
  }
  const id = crypto.randomUUID()
  const { error } = await supabase.rpc('save_manager_meeting', { p_id: id, p_version: 0, p_date: date, p_data: data })
  if (error) throw new Error(error.message)
  return id
}

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b)
const isObj = (x: unknown): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x)
const isRows = (x: unknown): x is { id: string }[] => Array.isArray(x) && x.every(r => isObj(r) && typeof r.id === 'string')

/** Combine two people's edits made from the same starting point. If both changed one field, mine wins. */
export function merge<T>(base: T, mine: T, theirs: T): T {
  if (same(mine, base)) return theirs
  if (same(theirs, base)) return mine
  if (isObj(mine) && isObj(theirs)) {
    const b: Record<string, unknown> = isObj(base) ? base : {}
    const out: Record<string, unknown> = {}
    const m: Record<string, unknown> = mine, t: Record<string, unknown> = theirs
    for (const k of new Set([...Object.keys(t), ...Object.keys(m)])) out[k] = merge(b[k], m[k], t[k])
    return out as T
  }
  if (isRows(mine) && isRows(theirs) && (isRows(base) || base === undefined)) {
    const find = (rows: { id: string }[], id: string) => rows.find(r => r.id === id)
    const b = (base || []) as { id: string }[]
    const ids = [...new Set([...theirs, ...mine].map(r => r.id))]
      // drop rows either person deleted
      .filter(id => !find(b, id) || (find(mine, id) && find(theirs, id)))
    return ids.map(id => {
      const m = find(mine, id), t = find(theirs, id)
      return m && t ? merge(find(b, id) as typeof m, m, t) : m || t
    }) as T
  }
  return mine
}
