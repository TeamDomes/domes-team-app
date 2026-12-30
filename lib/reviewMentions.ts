// Shared staff-name detection for Google reviews (webhook + Wall of Love).
// Rules: whole words only, case-insensitive, review_text only,
// active team members only, first_name + team.aliases. No fuzzy/substring matching.

import { goesBy } from './names'

export type StaffForMatch = {
  id: string
  first_name?: string | null
  full_name?: string | null
  aliases?: string[] | null
  is_active?: boolean | null
}

export type StaffMention = { id: string; name: string }

// Canonical tag stored in google_reviews.mentioned_staff.
// Stats pages turn it back into a person with memberForTag().
export function canonicalName(t: StaffForMatch): string {
  return goesBy(t)
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

// Capital-W "Will" that isn't starting a phrase like "Will be back" or "Will definitely return"
const WILL_AS_NAME = /(?<![\p{L}\p{N}])Will(?!\s+(?:be|not|never|always|definitely|absolutely|certainly|surely|probably|for sure|also|only|keep|continue|come|return|go|shop|buy|get|try|visit|stop|recommend|tell|make|have|do|see|you|they|we|i|it|this|the)(?![\p{L}\p{N}]))(?![\p{L}\p{N}])/u

function containsWholeWord(text: string, word: string): boolean {
  const w = word.trim()
  if (!w) return false
  // "Will" is also an everyday word ("I will be back", "Will definitely return"), so it needs
  // stricter matching than other names.
  if (w.toLowerCase() === 'will') {
    return WILL_AS_NAME.test(text)
  }
  // Not preceded/followed by a letter or digit (Unicode-aware). "Mari's" matches; "Marisa" doesn't.
  const re = new RegExp(`(?<![\\p{L}\\p{N}])${escapeRegex(w)}(?![\\p{L}\\p{N}])`, 'iu')
  return re.test(text)
}

export function detectStaffMentions(reviewText: string | null | undefined, team: StaffForMatch[]): StaffMention[] {
  if (!reviewText) return []
  const found: StaffMention[] = []
  for (const t of team) {
    if (t.is_active === false) continue
    const names = [t.first_name || canonicalName(t), ...(t.aliases || [])].filter((n): n is string => !!n && !!n.trim())
    if (names.some(n => containsWholeWord(reviewText, n))) {
      const name = canonicalName(t)
      if (name && !found.some(f => f.id === t.id)) found.push({ id: t.id, name })
    }
  }
  return found
}
