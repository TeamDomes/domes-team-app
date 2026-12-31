import { supabase } from '@/lib/supabase'
import { SHIFTS, type Shift } from '@/lib/shiftNotes'

// Daily Training Mastermind (30 Percent Rule format). Access is enforced in the database: see mastermind.sql.

export const CATEGORIES = ['Flower', 'Pre-roll', 'Vape', 'Gummy', 'Beverage', 'Concentrate', 'Tincture', 'Topical']
export const SLOW = ['Practice today’s product', 'Restock and face shelves', 'Cross-train in the vault']

export type Field =
  | 'led_by' | 'lead_on_duty' | 'win' | 'focus' | 'why' | 'great' | 'angle'
  | 'product' | 'category' | 'story' | 'label' | 'used' | 'goes_with' | 'say'
  | 'out' | 'instead' | 'new' | 'promos' | 'from_note' | 'goal'
  | 'floor' | 'vault' | 'cross' | 'phones' | 'passport' | 'slow_other' | 'asked' | 'answer'

export interface MastermindData {
  text: Partial<Record<Field, string>>
  practice: { guest: string; we: string }[]
  slow: string[]
}

export interface Mastermind {
  id: string
  mm_date: string
  shift: Shift
  data: MastermindData
  version: number
  updated_by_name: string
}

export interface MastermindAck { mastermind_id: string; team_member_id: string; name: string }

/** "Your First Seven Shifts: The Welcome" */
export const STARTERS: { angle: string; guest: string; we: string }[] = [
  { angle: 'Eyes up, hello first. Greet the guest before they have to look for you.', guest: 'Guest walks in while you are restocking.', we: 'Stop, look up, say hello.' },
  { angle: 'Use the name. You see it at check-in. Say it once, warmly.', guest: 'Check in a teammate as a guest.', we: 'Hand back the ID and use the name.' },
  { angle: 'Ask before you point. Start with an open question.', guest: 'Guest asks what’s good.', we: '“What kind of experience are you looking for today?” Listen. Then ask one more question before you show a product.' },
  { angle: 'The first visit. Slow down and show them how Domes works.', guest: '“I have never been in one of these before.”', we: 'Walk them through it with no rush and no jargon.' },
  { angle: 'The kiosk guest. Offer help without taking over.', guest: 'Guest has been on the same screen for a minute.', we: 'What do you say?' },
  { angle: 'The wait. Never let a guest wonder what is happening.', guest: 'The vault is backed up.', we: 'Tell the guest where the order is and stay with them.' },
  { angle: 'The goodbye. The visit ends when they leave the parking lot.', guest: 'The order is ready.', we: 'Hand it over, say thank you by name and give them a reason to come back.' },
]
export const STARTER_FOCUS = 'The Welcome'

export const blank = (): MastermindData => ({ text: {}, practice: [{ guest: '', we: '' }], slow: [] })

/** A new sheet based on an earlier one: keeps the week's teaching, clears what belongs to that shift */
export function carryOver(prev: MastermindData): MastermindData {
  const keep: Field[] = ['why', 'angle', 'product', 'category', 'story', 'label', 'used', 'goes_with', 'say', 'out', 'instead', 'new', 'promos']
  return { ...blank(), text: Object.fromEntries(keep.map(k => [k, prev.text[k] || ''])), practice: prev.practice.map(p => ({ ...p })) }
}

/** Newest first */
export async function loadMasterminds(): Promise<Mastermind[]> {
  const { data, error } = await supabase.from('masterminds').select('*').order('mm_date', { ascending: false }).range(0, 59)
  if (error) throw new Error(error.message)
  return ((data || []) as Mastermind[]).sort((a, b) => b.mm_date.localeCompare(a.mm_date) || SHIFTS.indexOf(b.shift) - SHIFTS.indexOf(a.shift))
}

export async function loadAcks(id: string): Promise<MastermindAck[]> {
  const { data, error } = await supabase.from('mastermind_acks').select('*').eq('mastermind_id', id).order('acked_at').range(0, 199)
  if (error) throw new Error(error.message)
  return (data || []) as MastermindAck[]
}
