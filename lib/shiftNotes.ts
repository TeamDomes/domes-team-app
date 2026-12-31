import { supabase } from '@/lib/supabase'

// Shift Notes (30 Percent Rule format). Access is enforced in the database: see shift-notes.sql.

export type Shift = 'Open' | 'Mid' | 'Close'
export const SHIFTS: Shift[] = ['Open', 'Mid', 'Close']

export interface Drawer { register: string; amount: number; kind: 'short' | 'over' }

export interface ShiftNote {
  id: string
  shift_date: string
  shift: Shift
  lead_id: string
  lead_name: string
  top_three: string[]
  wins: string
  guest_feedback: string
  team_concerns: string
  stock: string
  systems: string
  drawers_balanced: boolean
  drawers: Drawer[]
  focus: string
  created_at: string
  read_by_name: string | null
  read_at: string | null
}

export interface ActionItem {
  id: string
  note_id: string | null // null when the item came from a manager meeting
  what: string
  owner_name: string
  due_date: string
  done_at: string | null
  done_by_name: string | null
}

export type TextField = 'wins' | 'guest_feedback' | 'team_concerns' | 'stock' | 'systems' | 'focus'

export const FIELDS: { key: TextField; label: string; hint: string; example: string; icon: string }[] = [
  { key: 'wins', label: 'Wins', hint: 'Who did what for a guest', example: 'First-time guest came in nervous. [Name] slowed down and walked her through the menu. She left smiling.', icon: 'ti-trophy' },
  { key: 'guest_feedback', label: 'Guest feedback', hint: 'Good or bad, and how we handled it', example: 'Guest unhappy we were out of a gummy. Offered a similar one, he took it.', icon: 'ti-message-circle' },
  { key: 'team_concerns', label: 'Team concerns', hint: 'What the team needs answered. All Leads can read this, so take private or HR matters straight to Jennie.', example: 'Two people asked how holiday scheduling works.', icon: 'ti-users' },
  { key: 'stock', label: 'Stock', hint: 'Out, running low, or count is off', example: 'Down to 2 of the 1g carts in fulfillment. None in the vault.', icon: 'ti-package' },
  { key: 'systems', label: 'Systems', hint: 'Dutchie, Metrc, kiosk, printers', example: 'FF2 printer jammed twice. Restarting fixed it.', icon: 'ti-device-desktop' },
  { key: 'focus', label: 'This week’s Mastermind focus', hint: 'Where you saw it, or did not', example: 'Saw it at check-in all night. Lost it from 4:30 to 5:15 when we were short.', icon: 'ti-target' },
]

export const isNone = (s: string) => /^\s*(none|n\/a)?\.?\s*$/i.test(s || '')

export const drawerText = (n: ShiftNote) => n.drawers_balanced
  ? 'Balanced'
  : n.drawers.map(d => `Register ${d.register}: $${Number(d.amount).toFixed(2)} ${d.kind}`).join(', ')

/** Today (or a day offset from it) on this computer, as YYYY-MM-DD */
export function localDate(offsetDays = 0): string {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  return d.toLocaleDateString('en-CA')
}

/** Monday of the week containing a YYYY-MM-DD date */
export function mondayOf(date: string): string {
  const d = new Date(date + 'T12:00:00')
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7))
  return d.toLocaleDateString('en-CA')
}

export function addDays(date: string, n: number): string {
  const d = new Date(date + 'T12:00:00')
  d.setDate(d.getDate() + n)
  return d.toLocaleDateString('en-CA')
}

export const prettyDate = (date: string) =>
  new Date(date + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

/** Newest shift first */
export const byShift = (a: ShiftNote, b: ShiftNote) =>
  b.shift_date.localeCompare(a.shift_date)
  || SHIFTS.indexOf(b.shift) - SHIFTS.indexOf(a.shift)
  || b.created_at.localeCompare(a.created_at)

/** Notes for one week (Monday start) with their action items */
export async function loadWeek(monday: string): Promise<ShiftNote[]> {
  const { data, error } = await supabase.from('shift_notes').select('*')
    .gte('shift_date', monday).lte('shift_date', addDays(monday, 6)).range(0, 999)
  if (error) throw new Error(error.message)
  return ((data || []) as ShiftNote[]).sort(byShift)
}

export async function loadLatest(): Promise<ShiftNote | null> {
  const { data, error } = await supabase.from('shift_notes').select('*')
    .order('shift_date', { ascending: false }).order('created_at', { ascending: false }).range(0, 9)
  if (error) throw new Error(error.message)
  return ((data || []) as ShiftNote[]).sort(byShift)[0] || null
}

/** Every open action item, plus all items belonging to the given notes */
export async function loadActions(noteIds: string[]): Promise<ActionItem[]> {
  const open = supabase.from('shift_note_actions').select('*').is('done_at', null).order('due_date').range(0, 999)
  const mine = noteIds.length ? supabase.from('shift_note_actions').select('*').in('note_id', noteIds).range(0, 999) : null
  const [a, b] = await Promise.all([open, mine])
  const error = a.error || b?.error
  if (error) throw new Error(error.message)
  const all = new Map<string, ActionItem>()
  for (const x of [...(a.data || []), ...(b?.data || [])] as ActionItem[]) all.set(x.id, x)
  return [...all.values()].sort((x, y) => x.due_date.localeCompare(y.due_date))
}
