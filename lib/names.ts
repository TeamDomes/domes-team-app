// Name helpers shared by the report importers and review counts.

export type NamedMember = { first_name?: string | null; full_name?: string | null; is_active?: boolean | null }

/** What the person goes by: team.first_name, else the first word of full_name. */
export function goesBy(t: NamedMember): string {
  return (t.first_name || '').trim() || (t.full_name || '').trim().split(/\s+/)[0] || ''
}

/**
 * Same first name and compatible last name, where either side may be just an initial:
 * "Eric S." = "Eric Siegel", but not "Eric C.". Needed when two people share a first name.
 */
export function firstAndLastMatch(a: string, b: string): boolean {
  const words = (s: string) => s.toLowerCase().replace(/\./g, '').trim().split(/\s+/).filter(Boolean)
  const x = words(a), y = words(b)
  if (x.length < 2 || y.length < 2 || x[0] !== y[0]) return false
  const lx = x[x.length - 1], ly = y[y.length - 1]
  return lx.startsWith(ly) || ly.startsWith(lx)
}

/** The one person a saved review tag refers to: whoever goes by that name, else a first-name match. */
export function memberForTag<T extends NamedMember>(tag: string, team: T[]): T | undefined {
  const n = tag.trim().toLowerCase()
  const current = [...team].sort((a, b) => Number(a.is_active === false) - Number(b.is_active === false))
  return current.find(t => goesBy(t).toLowerCase() === n)
    || current.find(t => (t.full_name || '').trim().split(/\s+/)[0].toLowerCase() === n)
}
