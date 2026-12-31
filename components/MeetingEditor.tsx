'use client'

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { supabase } from '@/lib/supabase'
import { FIELDS, drawerText, isNone, localDate, loadActions, prettyDate, addDays, type ActionItem, type ShiftNote } from '@/lib/shiftNotes'
import { concernFrom, loadNotesFor, loadNumbers, merge, newProblem, type Meeting, type MeetingData } from '@/lib/meetings'

const card: CSSProperties = { background: '#fff', borderRadius: 14, padding: '18px 20px', marginBottom: 14, boxShadow: '0 2px 8px rgba(0,0,0,0.1)', color: '#3d3229' }
const input: CSSProperties = { width: '100%', boxSizing: 'border-box', padding: '9px 11px', borderRadius: 8, border: '1px solid #c9bdae', fontSize: 16, fontFamily: 'inherit', background: '#fff', color: '#2b2118' }
const lab: CSSProperties = { display: 'block', fontSize: 13, fontWeight: 700, color: '#543c2d', marginBottom: 4 }
const hint: CSSProperties = { margin: '0 0 12px', fontSize: 14, color: '#7a6a5c' }
const rowBox: CSSProperties = { border: '1px solid #e9e3d8', borderRadius: 10, padding: 12, marginBottom: 10 }
const two: CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 230px), 1fr))', gap: 12 }
const linkBtn: CSSProperties = { background: 'none', border: 'none', color: '#2e6330', fontSize: 14, fontWeight: 700, cursor: 'pointer', padding: '6px 0', fontFamily: 'inherit' }
const pill: CSSProperties = { background: 'rgba(255,255,255,0.92)', border: '1px solid rgba(0,0,0,0.12)', padding: '8px 16px', borderRadius: 20, fontSize: 13, color: '#333', boxShadow: '0 2px 6px rgba(0,0,0,0.1)', cursor: 'pointer', fontFamily: 'inherit' }

function Section({ n, title, min, note, children }: { n: string; title: string; min: number; note?: string; children: ReactNode }) {
  return (
    <section style={card}>
      <h2 style={{ margin: '0 0 4px', fontSize: 19, color: '#543c2d', display: 'flex', justifyContent: 'space-between', gap: 10 }}>
        <span><span style={{ color: '#f37029' }}>{n}</span> {title}</span>
        <span style={{ fontSize: 13, color: '#7a6a5c', fontFamily: 'Cooper Light, system-ui, sans-serif', whiteSpace: 'nowrap', paddingTop: 4 }}>{min} min</span>
      </h2>
      {note ? <p style={hint}>{note}</p> : <div style={{ height: 8 }} />}
      {children}
    </section>
  )
}

/** Read-only entries pulled from the shift notes */
function FromNotes({ title, rows }: { title: string; rows: { key: string; when: string; text: string; action?: ReactNode }[] }) {
  if (!rows.length) return null
  return (
    <div style={{ background: '#f8f1dc', borderRadius: 10, padding: '10px 14px', marginBottom: 12, fontSize: 14 }}>
      <strong style={{ color: '#543c2d' }}>{title}</strong>
      {rows.map(r => (
        <div key={r.key} style={{ marginTop: 6, overflowWrap: 'anywhere' }}>
          <span style={{ color: '#6b5a49' }}>{r.when}:</span> {r.text} {r.action}
        </div>
      ))}
    </div>
  )
}

export default function MeetingEditor({ meeting, prev, admins, team, onBack, onChanged }: {
  meeting: Meeting; prev: Meeting | null; admins: string[]; team: string[]
  onBack: () => void; onChanged: () => Promise<void>
}) {
  const done = !!meeting.finished_at
  const [d, setD] = useState<MeetingData>(meeting.data)
  const [status, setStatus] = useState<'saved' | 'saving' | 'unsaved' | 'error'>('saved')
  const [error, setError] = useState('')
  const [notes, setNotes] = useState<ShiftNote[]>([])
  const [actions, setActions] = useState<ActionItem[]>([])
  const [ran, setRan] = useState<string[]>([])
  const [gaps, setGaps] = useState<{ must: string[]; should: string[] } | null>(null)
  const [busy, setBusy] = useState(false)

  const latest = useRef(meeting.data) // what's on screen
  const base = useRef(meeting.data) // last version we know the database has
  const version = useRef(meeting.version)
  const saving = useRef<Promise<boolean> | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    Promise.all([loadNotesFor(meeting.meeting_date, prev), loadActions([])])
      .then(([n, a]) => { setNotes(n); setActions(a) })
      .catch(e => setError(`Could not load shift notes: ${e.message}`))
  }, [meeting.meeting_date, prev])

  // Which Masterminds were posted since the last meeting
  useEffect(() => {
    supabase.from('masterminds').select('mm_date, shift').gte('mm_date', prev?.meeting_date || addDays(meeting.meeting_date, -7)).lte('mm_date', meeting.meeting_date).order('mm_date')
      .then(({ data }) => setRan((data || []).map((x: any) => `${prettyDate(x.mm_date)} ${x.shift}`)))
  }, [meeting.meeting_date, prev])

  const pushChanges = useCallback(async (): Promise<boolean> => {
    for (let attempt = 0; attempt < 4; attempt++) {
      const sending = latest.current
      if (JSON.stringify(sending) === JSON.stringify(base.current)) { setStatus('saved'); setError(''); return true }
      const { data: v, error: e } = await supabase.rpc('save_manager_meeting', { p_id: meeting.id, p_version: version.current, p_date: meeting.meeting_date, p_data: sending })
      if (e) { setStatus('error'); setError(`Not saved: ${e.message}. Your changes are still on this screen.`); return false }
      if (v !== null) { version.current = v; base.current = sending; continue }
      // Someone else saved first: take their changes and ours together, then try again
      const { data: row, error: e2 } = await supabase.from('manager_meetings').select('*').eq('id', meeting.id).single()
      if (e2 || !row) { setStatus('error'); setError('Not saved: could not get the latest version. Your changes are still on this screen.'); return false }
      latest.current = merge(base.current, latest.current, (row as Meeting).data)
      base.current = (row as Meeting).data
      version.current = (row as Meeting).version
      setD(latest.current)
    }
    setStatus('unsaved')
    return false
  }, [meeting.id, meeting.meeting_date])

  // One save at a time, always followed by anything typed meanwhile
  const save = useCallback(async (): Promise<boolean> => {
    if (timer.current) clearTimeout(timer.current)
    if (saving.current) await saving.current
    setStatus('saving')
    saving.current = pushChanges()
    const ok = await saving.current
    saving.current = null
    return ok
  }, [pushChanges])

  const change = useCallback((fn: (x: MeetingData) => MeetingData) => {
    latest.current = fn(latest.current)
    setD(latest.current)
    setStatus('unsaved')
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(save, 1200)
  }, [save])

  // Don't lose the last few words if the page is closed or left
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (JSON.stringify(latest.current) !== JSON.stringify(base.current)) { save(); e.preventDefault() }
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [save])

  // Pick up other managers' changes when coming back to this tab
  useEffect(() => {
    if (done) return
    const refresh = async () => {
      if (saving.current || JSON.stringify(latest.current) !== JSON.stringify(base.current)) return
      const { data: row } = await supabase.from('manager_meetings').select('*').eq('id', meeting.id).single()
      if (!row || (row as Meeting).version <= version.current || JSON.stringify(latest.current) !== JSON.stringify(base.current)) return
      latest.current = base.current = (row as Meeting).data
      version.current = (row as Meeting).version
      setD(latest.current)
    }
    window.addEventListener('focus', refresh)
    return () => window.removeEventListener('focus', refresh)
  }, [done, meeting.id])

  type Group = 'reset' | 'numbers' | 'staffing' | 'ops' | 'focus'
  const setIn = (g: Group, k: string, v: string) => change(x => ({ ...x, [g]: { ...x[g], [k]: v } }))
  type ListKey = 'commitments' | 'concerns' | 'problems'
  const setRow = (l: ListKey, id: string, patch: Record<string, string>) =>
    change(x => ({ ...x, [l]: (x[l] as { id: string }[]).map(r => r.id === id ? { ...r, ...patch } : r) }))
  const dropRow = (l: ListKey, id: string) => change(x => ({ ...x, [l]: (x[l] as { id: string }[]).filter(r => r.id !== id) }))

  const field = (g: Group, k: string, label: string, opts: { big?: boolean; ph?: string; prefix?: string } = {}) => {
    const v = (d[g] as Record<string, string>)[k] || ''
    return (
      <label key={k} style={{ display: 'block' }}>
        <span style={lab}>{label}</span>
        {done ? <span style={{ fontSize: 15, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{v ? (opts.prefix || '') + v : '–'}</span>
          : opts.big ? <textarea aria-label={label} rows={2} value={v} placeholder={opts.ph} onChange={e => setIn(g, k, e.target.value)} style={{ ...input, resize: 'vertical' }} />
          : <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>{opts.prefix}<input aria-label={label} value={v} placeholder={opts.ph} onChange={e => setIn(g, k, e.target.value)} style={input} /></span>}
      </label>
    )
  }

  const choice = (value: string, options: [string, string][], pick: (v: string) => void, name: string) => (
    <div role="group" aria-label={name} style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {options.map(([v, l]) => {
        const on = value === v
        return <button key={v} type="button" disabled={done} aria-pressed={on} onClick={() => pick(on ? '' : v)} style={{ padding: '7px 14px', borderRadius: 20, fontSize: 14, fontFamily: 'inherit', cursor: done ? 'default' : 'pointer', border: '1px solid ' + (on ? '#3a7b3c' : '#c9bdae'), background: on ? '#3a7b3c' : '#fff', color: on ? '#fff' : '#3d3229' }}>{l}</button>
      })}
    </div>
  )
  const trend = (k: string, name: string) => <div><span style={lab}>Compared with the week before</span>{choice(d.numbers[k] || '', [['Up', 'Up'], ['Down', 'Down'], ['Same', 'Same']], v => setIn('numbers', k, v), name)}</div>

  const text = (value: string, onChange: (v: string) => void, label: string, big = false, ph = '') => done
    ? <span style={{ fontSize: 15, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{value || '–'}</span>
    : big ? <textarea aria-label={label} placeholder={ph || label} rows={2} value={value} onChange={e => onChange(e.target.value)} style={{ ...input, resize: 'vertical' }} />
    : <input aria-label={label} placeholder={ph || label} value={value} onChange={e => onChange(e.target.value)} style={input} />
  const person = (value: string, onChange: (v: string) => void, label: string, names = team) => done
    ? <span style={{ fontSize: 15 }}>{value || '–'}</span>
    : <select aria-label={label} value={value} onChange={e => onChange(e.target.value)} style={input}><option value="">{label}</option>{[...new Set([...names, value])].filter(Boolean).map(n => <option key={n}>{n}</option>)}</select>
  const date = (value: string, onChange: (v: string) => void, label: string) => done
    ? <span style={{ fontSize: 15 }}>{value ? prettyDate(value) : '–'}</span>
    : <input aria-label={label} type="date" value={value} onChange={e => onChange(e.target.value)} style={input} />
  const remove = (l: ListKey, id: string) => !done && <button type="button" onClick={() => dropRow(l, id)} style={{ ...linkBtn, color: '#b71c1c' }}>Remove</button>

  const when = (n: ShiftNote) => `${prettyDate(n.shift_date)} ${n.shift}`
  const entries = (k: (typeof FIELDS)[number]['key'], action?: (n: ShiftNote) => ReactNode) =>
    notes.filter(n => !isNone(n[k])).map(n => ({ key: n.id + k, when: when(n), text: n[k], action: action?.(n) }))
  const takeOn = (label: string, t: string) => !done && !d.problems.some(p => p.problem === t)
    ? <button type="button" aria-label={`Solve: ${label}`} onClick={() => change(x => {
        const blank = x.problems.find(p => !p.problem && !p.what)
        return { ...x, problems: blank ? x.problems.map(p => p.id === blank.id ? { ...p, problem: t } : p) : [...x.problems, newProblem(t)] }
      })} style={{ ...linkBtn, padding: 0 }}>Solve this</button> : null

  // Registers that were off more than once
  const offBy = new Map<string, number>()
  for (const n of notes) for (const r of new Set(n.drawers_balanced ? [] : n.drawers.map(x => x.register.trim()))) offBy.set(r, (offBy.get(r) || 0) + 1)
  const repeats = [...offBy].filter(([, c]) => c > 1).map(([r, c]) => ({ key: r, when: `${c} times`, text: `Register ${r} was over or short`, action: takeOn(r, `Register ${r} over or short ${c} times`) }))
  const unseen = notes.filter(n => !isNone(n.team_concerns) && !d.concerns.some(c => c.id === n.id))
  const today = localDate()
  const overdue = actions.filter(a => a.due_date < today)

  async function refreshNumbers() {
    setBusy(true)
    try {
      const { values } = await loadNumbers(meeting.meeting_date, notes)
      change(x => ({ ...x, numbers: { ...x.numbers, ...values } }))
    } catch (e: any) { setError(`Could not load the numbers: ${e.message}`) }
    setBusy(false)
  }

  function check() {
    const x = latest.current
    const must: string[] = []
    const should: string[] = []
    if (!x.focus.focus?.trim()) must.push('This week’s one focus')
    if (!x.focus.great?.trim()) must.push('What great looks like')
    if (x.problems.some(p => p.what.trim() && (!p.who || !p.by))) must.push('A name and deadline for each problem-solving action')
    if (x.concerns.some(c => c.concern.trim() && (!c.answer.trim() || !c.who))) should.push('Every team concern needs an answer and someone to tell the team')
    if (x.commitments.some(c => !c.done)) should.push('Last week’s commitments: done or not done')
    const without = x.in_room.filter(n => !x.priorities[n]?.what.trim())
    if (without.length) should.push(`One priority from ${without.join(' and ')}`)
    return { must, should }
  }

  async function finish(anyway = false) {
    const g = check()
    if (g.must.length || (g.should.length && !anyway)) { setGaps(g); return }
    setBusy(true); setGaps(null)
    if (await save()) {
      const { error: e } = await supabase.rpc('finish_manager_meeting', { p_id: meeting.id, p_finished: true })
      if (e) setError(`Could not finish the meeting: ${e.message}`)
      else { await onChanged(); window.scrollTo(0, 0) }
    }
    setBusy(false)
  }

  async function reopen() {
    setBusy(true)
    const { error: e } = await supabase.rpc('finish_manager_meeting', { p_id: meeting.id, p_finished: false })
    if (e) setError(`Could not reopen: ${e.message}`)
    else await onChanged()
    setBusy(false)
  }

  async function back() {
    if (!done && !(await save())) return
    await onChanged(); onBack()
  }

  const statusText = { saved: 'Saved', saving: 'Saving...', unsaved: 'Saving soon...', error: 'Not saved' }[status]

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: 20 }}>
      <div style={{ position: 'sticky', top: 8, zIndex: 5, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <button type="button" onClick={back} style={pill}>{'←'} All meetings</button>
        {!done && <span role="status" style={{ ...pill, cursor: 'default', color: status === 'error' ? '#b71c1c' : '#333' }}>{statusText}</span>}
      </div>
      <h1 style={{ margin: '0 0 4px', fontSize: 28, color: '#f37029' }}>Weekly Manager Meeting</h1>
      <p style={{ margin: '0 0 14px', color: 'var(--theme-text)', fontSize: 15 }}>{prettyDate(meeting.meeting_date)} · 45 minutes · leave with one focus</p>
      {error && <div role="alert" style={{ ...card, background: '#fdecea', color: '#b71c1c' }}>{error} {status === 'error' && <button type="button" onClick={save} style={{ ...linkBtn, color: '#b71c1c', textDecoration: 'underline' }}>Try again</button>}</div>}
      {done && <div style={{ ...card, background: '#e8f5e9' }}>This meeting is finished. <button type="button" disabled={busy} onClick={reopen} style={linkBtn}>Reopen to edit</button></div>}

      <div style={card}>
        <span style={lab}>In the room</span>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
          {[...new Set([...admins, ...d.in_room])].map(n => {
            const on = d.in_room.includes(n)
            return <button key={n} type="button" disabled={done} aria-pressed={on} onClick={() => change(x => ({ ...x, in_room: on ? x.in_room.filter(y => y !== n) : [...x.in_room, n] }))} style={{ padding: '7px 14px', borderRadius: 20, fontSize: 14, fontFamily: 'inherit', cursor: 'pointer', border: '1px solid ' + (on ? '#3a7b3c' : '#c9bdae'), background: on ? '#3a7b3c' : '#fff', color: on ? '#fff' : '#3d3229' }}>{n}</button>
          })}
        </div>
        <div style={two}>
          <div><span style={lab}>Facilitator</span>{person(d.facilitator, v => change(x => ({ ...x, facilitator: v })), 'Who’s running it?', d.in_room.length ? d.in_room : admins)}</div>
          <div><span style={lab}>Covering the floor</span>{person(d.covering, v => change(x => ({ ...x, covering: v })), 'Who’s covering?')}</div>
        </div>
        <p style={{ ...hint, margin: '14px 0 0' }}>Managers only. Staff conversations stay in this room. Only the weekly focus and problem-solving actions are shared outside this page.</p>
      </div>

      <Section n="0" title="Daily Mastermind Reset" min={4}>
        <p style={{ margin: '0 0 10px', fontSize: 15 }}><strong>Last week&rsquo;s focus:</strong> {prev?.data.focus.focus || 'None recorded yet'}</p>
        <FromNotes title="Where leads saw it, or did not" rows={entries('focus')} />
        {ran.length > 0 && <p style={{ margin: '0 0 10px', fontSize: 14, color: '#6b5a49' }}><strong>Masterminds posted:</strong> {ran.join(', ')}</p>}
        <span style={lab}>Did it run every shift?</span>
        <div style={{ marginBottom: 12 }}>{choice(d.reset.ran, [['yes', 'Yes'], ['no', 'No']], v => setIn('reset', 'ran', v), 'Did it run every shift?')}</div>
        <div style={two}>
          {field('reset', 'missed', 'Shifts missed, and why', { big: true })}
          {field('reset', 'stuck', 'Where it stuck, and with whom', { big: true })}
          {field('reset', 'not_stuck', 'Where it did not stick, and with whom', { big: true })}
        </div>
      </Section>

      <Section n="1" title="Hospitality and Culture Wins" min={3} note="Each manager shares one win. Name the person and what they did for the guest.">
        <FromNotes title="Wins from the shift notes" rows={entries('wins')} />
        {d.in_room.length === 0 && <p style={hint}>Choose who&rsquo;s in the room above.</p>}
        {d.in_room.map(n => <div key={n} style={{ marginBottom: 10 }}><span style={lab}>{n}</span>{text(d.wins[n] || '', v => change(x => ({ ...x, wins: { ...x.wins, [n]: v } })), `Win from ${n}`, true)}</div>)}
      </Section>

      <Section n="2" title="Last Week Review" min={5} note="Did we do what we committed to? Done or not done. If not, it gets a new date today.">
        {d.commitments.length === 0 && <p style={hint}>No commitments from last week. This fills in from this meeting&rsquo;s priorities next time.</p>}
        {d.commitments.map(c => (
          <div key={c.id} style={rowBox}>
            <p style={{ margin: '0 0 8px', fontSize: 15 }}><strong>{c.who}:</strong> {c.what}</p>
            {choice(c.done, [['yes', 'Done'], ['no', 'Not done']], v => setRow('commitments', c.id, { done: v }), `${c.who}: done?`)}
            <div style={{ ...two, marginTop: 8 }}>
              <div>{text(c.note, v => setRow('commitments', c.id, { note: v }), 'How it went')}</div>
              {c.done === 'no' && <div><span style={lab}>New date</span>{date(c.by, v => setRow('commitments', c.id, { by: v }), 'New date')}</div>}
            </div>
          </div>
        ))}
        {!done && overdue.length > 0 && <FromNotes title="Overdue on the Needs Action list" rows={overdue.map(a => ({ key: a.id, when: `${a.owner_name}, due ${prettyDate(a.due_date)}`, text: a.what }))} />}
      </Section>

      <Section n="3" title="The Numbers" min={6} note="Store totals only, not per person.">
        {!done && <button type="button" disabled={busy} onClick={refreshNumbers} style={{ ...linkBtn, marginBottom: 8 }}>Refresh transactions, average sale, reviews and drawers from the app</button>}
        <div style={rowBox}><strong>Guests</strong><div style={{ ...two, marginTop: 8 }}>
          {field('numbers', 'new_guests', 'New')}{field('numbers', 'returning', 'Returning')}{field('numbers', 'transactions', 'Transactions')}
          {trend('guests_trend', 'Guests trend')}{field('numbers', 'guests_why', 'Why', { big: true })}
        </div></div>
        <div style={rowBox}><strong>Average sale</strong><div style={{ ...two, marginTop: 8 }}>
          {field('numbers', 'avg_sale', 'Last week', { prefix: '$' })}{trend('avg_trend', 'Average sale trend')}{field('numbers', 'avg_lift', 'How we lift it', { big: true })}
        </div></div>
        <div style={rowBox}><strong>Google reviews</strong><div style={{ ...two, marginTop: 8 }}>
          {field('numbers', 'rating', 'Rating')}{field('numbers', 'new_reviews', 'New reviews')}{field('numbers', 'no_reply', 'Reviews with no reply')}
          {field('numbers', 'reviews_said', 'What guests praised or flagged', { big: true })}{field('numbers', 'reviews_more', 'How we get more this week', { big: true })}
        </div></div>
        <div style={rowBox}><strong>Product</strong><div style={{ marginTop: 8 }}><FromNotes title="Stock from the shift notes" rows={entries('stock')} /></div><div style={two}>
          {field('numbers', 'moving', 'Moving')}{field('numbers', 'not_moving', 'Not moving')}{field('numbers', 'out', 'Out of stock')}{field('numbers', 'spotlight', 'Needs a Product Spotlight')}
        </div></div>
        <div style={{ ...rowBox, marginBottom: 0 }}><strong>Cash drawers and inventory</strong><div style={{ ...two, marginTop: 8 }}>
          {field('numbers', 'drawers', 'Drawers over / short', { big: true })}{field('numbers', 'count_diff', 'Count differences', { big: true })}{field('numbers', 'what_happened', 'What happened', { big: true })}
          <div><span style={lab}>Seen before?</span>{choice(d.numbers.seen || '', [['one', 'One-off'], ['before', 'Seen before']], v => setIn('numbers', 'seen', v), 'Seen before?')}</div>
          {field('numbers', 'fix', 'Fix', { big: true })}
        </div></div>
      </Section>

      <Section n="4" title="Staffing" min={6} note="Go around the whole team. How is each person doing? Say it here first, not weeks later.">
        <div style={two}>
          {field('staffing', 'standing', 'Standing out / ready to grow or cross-train', { big: true })}
          {field('staffing', 'new_hires', 'New hires and passport progress', { big: true })}
          {field('staffing', 'coaching', 'Coaching, conduct or attendance to address', { big: true })}
          {field('staffing', 'risk', 'At risk of leaving, or schedule requests', { big: true })}
          {field('staffing', 'need', 'Do we need more people? Where?', { big: true })}
          {field('staffing', 'uncovered', 'Shifts with no GM or AGM on the floor', { big: true })}
        </div>
        <p style={{ ...hint, margin: '10px 0 0' }}><a href="/learn/admin" target="_blank" rel="noreferrer" style={{ color: '#2e6330' }}>Open Team Progress for passports ↗</a></p>
      </Section>

      <Section n="5" title="Vault, Operations and Compliance" min={5}>
        <FromNotes title="Systems from the shift notes" rows={entries('systems')} />
        <div style={two}>
          {field('ops', 'systems', 'Dutchie, Metrc or offline-mode issues', { big: true })}
          {field('ops', 'deliveries', 'Deliveries, receiving and vendor issues', { big: true })}
          {field('ops', 'repairs', 'Repairs and supplies', { big: true })}
          {field('ops', 'id_returns', 'ID, returns or refused-sale issues', { big: true })}
          {field('ops', 'policy', 'Policy or rule changes to teach this week', { big: true })}
          {field('ops', 'promos', 'Promos and new products this week', { big: true })}
        </div>
      </Section>

      <Section n="6" title="Team Concerns" min={3} note="Every concern from the shift notes gets an answer. “No, and here is why” is an answer. Silence is not.">
        {!done && <FromNotes title="Newer concerns from the shift notes" rows={unseen.map(n => ({ key: n.id, when: when(n), text: n.team_concerns, action: <button type="button" onClick={() => change(x => ({ ...x, concerns: [...x.concerns, concernFrom(n)] }))} style={{ ...linkBtn, padding: 0 }}>Add</button> }))} />}
        {d.concerns.length === 0 && unseen.length === 0 && <p style={hint}>None from the shift notes.</p>}
        {d.concerns.map(c => (
          <div key={c.id} style={rowBox}>
            <span style={lab}>Concern</span>{text(c.concern, v => setRow('concerns', c.id, { concern: v }), 'Concern', true)}
            <span style={{ ...lab, marginTop: 8 }}>Our answer</span>{text(c.answer, v => setRow('concerns', c.id, { answer: v }), 'Our answer', true)}
            <div style={{ ...two, marginTop: 8 }}>
              <div><span style={lab}>Who tells the team</span>{person(c.who, v => setRow('concerns', c.id, { who: v }), 'Who?')}</div>
              <div><span style={lab}>By</span>{date(c.by, v => setRow('concerns', c.id, { by: v }), 'Tell the team by')}</div>
            </div>
            {remove('concerns', c.id)}
          </div>
        ))}
        {!done && <button type="button" onClick={() => change(x => ({ ...x, concerns: [...x.concerns, { id: crypto.randomUUID(), concern: '', answer: '', who: '', by: '' }] }))} style={linkBtn}>+ Add a concern</button>}
      </Section>

      <Section n="7" title="Problem Solving" min={8} note="Once is an incident. Twice, watch it. Three times is a system problem. Fix the system here.">
        <FromNotes title="Repeating in the shift notes" rows={repeats} />
        {!done && <FromNotes title="Everything reported this week" rows={[
          ...entries('stock', n => takeOn(n.stock, n.stock)), ...entries('systems', n => takeOn(n.systems, n.systems)), ...entries('guest_feedback', n => takeOn(n.guest_feedback, n.guest_feedback)),
          ...notes.filter(n => !n.drawers_balanced).map(n => ({ key: n.id + 'dr', when: when(n), text: drawerText(n) })),
        ]} />}
        {d.problems.map((p, i) => (
          <div key={p.id} style={rowBox}>
            <strong>Issue {i + 1}</strong>
            <div style={{ marginTop: 8 }}><span style={lab}>Problem</span>{text(p.problem, v => setRow('problems', p.id, { problem: v }), 'Problem', true)}</div>
            <div style={{ ...two, marginTop: 8 }}>
              <div><span style={lab}>Times in notes</span>{text(p.times, v => setRow('problems', p.id, { times: v }), 'Times in notes')}</div>
              <div><span style={lab}>Who it affects</span>{text(p.affects, v => setRow('problems', p.id, { affects: v }), 'Who it affects')}</div>
            </div>
            <div style={{ marginTop: 8 }}><span style={lab}>Ideas</span>{text(p.ideas, v => setRow('problems', p.id, { ideas: v }), 'Ideas', true)}</div>
            <div style={{ marginTop: 8 }}><span style={lab}>Action (Leads will see this on the Needs Action list)</span>{text(p.what, v => setRow('problems', p.id, { what: v }), 'Action')}</div>
            <div style={{ ...two, marginTop: 8 }}>
              <div><span style={lab}>Who will do it</span>{person(p.who, v => setRow('problems', p.id, { who: v }), 'Who will do it?')}</div>
              <div><span style={lab}>By</span>{date(p.by, v => setRow('problems', p.id, { by: v }), 'Action deadline')}</div>
            </div>
            {remove('problems', p.id)}
          </div>
        ))}
        {!done && <button type="button" onClick={() => change(x => ({ ...x, problems: [...x.problems, newProblem()] }))} style={linkBtn}>+ Add an issue</button>}
      </Section>

      <Section n="8" title="This Week’s Priorities" min={5} note="Each manager commits to one thing. Say it out loud. We open with it next week.">
        {d.in_room.length === 0 && <p style={hint}>Choose who&rsquo;s in the room at the top.</p>}
        {d.in_room.map(n => {
          const p = d.priorities[n] || { what: '', by: '' }
          const set = (patch: Partial<typeof p>) => change(x => ({ ...x, priorities: { ...x.priorities, [n]: { ...(x.priorities[n] || { what: '', by: '' }), ...patch } } }))
          return (
            <div key={n} style={rowBox}>
              <span style={lab}>{n}</span>
              {text(p.what, v => set({ what: v }), `Priority for ${n}`, false, 'My one priority')}
              <div style={{ marginTop: 8, maxWidth: 230 }}><span style={lab}>By</span>{date(p.by, v => set({ by: v }), `Deadline for ${n}`)}</div>
            </div>
          )
        })}
      </Section>

      <section style={{ ...card, background: '#f4e6b4' }}>
        <h2 style={{ margin: '0 0 4px', fontSize: 19, color: '#543c2d' }}>Set the focus before anyone leaves</h2>
        <p style={{ ...hint, color: '#6b5a49' }}>The focus and what great looks like will show on the Shift Notes form.</p>
        <div style={{ display: 'grid', gap: 12 }}>
          {field('focus', 'focus', 'This week’s one focus')}
          {field('focus', 'led', 'What led us to it', { ph: 'A shift note, a review or a number' })}
          {field('focus', 'great', 'What great looks like', { ph: 'Example: every guest is greeted within 10 seconds of walking in' })}
          {field('focus', 'leaders', 'Who leads each Mastermind', { big: true })}
          {field('focus', 'leads_know', 'What team leads need to know, and who tells them', { big: true })}
        </div>
      </section>

      <section style={card}>{field('focus', 'parking', 'Parking lot (anything else goes here, not into the 45 minutes)', { big: true })}</section>

      {gaps && (
        <div role="alert" style={{ ...card, background: '#fff3cd', color: '#5f4700' }}>
          {gaps.must.length > 0 && <><strong>Needed before you finish:</strong><ul style={{ margin: '6px 0 10px', paddingLeft: 20 }}>{gaps.must.map(g => <li key={g}>{g}</li>)}</ul></>}
          {gaps.should.length > 0 && <><strong>Still blank:</strong><ul style={{ margin: '6px 0 0', paddingLeft: 20 }}>{gaps.should.map(g => <li key={g}>{g}</li>)}</ul></>}
          {gaps.must.length === 0 && <button type="button" disabled={busy} onClick={() => finish(true)} style={{ ...linkBtn, color: '#5f4700', textDecoration: 'underline' }}>Finish anyway</button>}
        </div>
      )}
      {!done && <button type="button" disabled={busy} onClick={() => finish()} style={{ width: '100%', background: '#3a7b3c', color: '#fff', border: 'none', borderRadius: 10, padding: 15, fontSize: 17, fontFamily: 'Cooper Black, serif', cursor: 'pointer', marginBottom: 40, opacity: busy ? 0.6 : 1 }}>Finish meeting</button>}
    </div>
  )
}
