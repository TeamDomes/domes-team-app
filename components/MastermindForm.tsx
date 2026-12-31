'use client'

import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { supabase } from '@/lib/supabase'
import { SHIFTS, isNone, loadLatest, loadWeek, localDate, mondayOf, prettyDate, type Shift, type ShiftNote } from '@/lib/shiftNotes'
import { CATEGORIES, SLOW, STARTERS, STARTER_FOCUS, blank, carryOver, type Field, type Mastermind, type MastermindData } from '@/lib/mastermind'

const card: CSSProperties = { background: '#fff', borderRadius: 14, padding: '16px 18px', marginBottom: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.1)', color: '#3d3229' }
const input: CSSProperties = { width: '100%', boxSizing: 'border-box', padding: '9px 11px', borderRadius: 8, border: '1px solid #c9bdae', fontSize: 16, fontFamily: 'inherit', background: '#fff', color: '#2b2118' }
const lab: CSSProperties = { display: 'block', fontSize: 13, fontWeight: 700, color: '#543c2d', marginBottom: 4 }
const two: CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 230px), 1fr))', gap: 12 }
const linkBtn: CSSProperties = { background: 'none', border: 'none', color: '#2e6330', fontSize: 14, fontWeight: 700, cursor: 'pointer', padding: '4px 0', fontFamily: 'inherit' }
const chip = (on: boolean): CSSProperties => ({ padding: '8px 14px', borderRadius: 20, fontSize: 14, cursor: 'pointer', fontFamily: 'inherit', border: '1px solid ' + (on ? '#3a7b3c' : '#c9bdae'), background: on ? '#3a7b3c' : '#fff', color: on ? '#fff' : '#3d3229' })

function Part({ n, title, min, hint, children }: { n: string; title: string; min?: string; hint?: string; children: ReactNode }) {
  return (
    <section style={card}>
      <h2 style={{ margin: '0 0 4px', fontSize: 18, color: '#543c2d', display: 'flex', justifyContent: 'space-between' }}><span>{n && <span style={{ color: '#f37029' }}>{n} </span>}{title}</span><span style={{ fontSize: 13, color: '#7a6a5c', fontFamily: 'Cooper Light, system-ui, sans-serif' }}>{min}</span></h2>
      {hint && <p style={{ margin: '0 0 10px', fontSize: 13, color: '#7a6a5c' }}>{hint}</p>}
      <div style={{ display: 'grid', gap: 12, marginTop: 8 }}>{children}</div>
    </section>
  )
}

export default function MastermindForm({ mine, existing, team, leads, all, onCancel, onSaved }: {
  mine: string; existing: Mastermind | null; team: string[]; leads: string[]; all: Mastermind[]
  onCancel: () => void; onSaved: (id: string) => void
}) {
  // An unfinished new sheet from earlier today, in case the Lead got pulled away or signed out
  const draftKey = `mastermind-draft-${mine}`
  const [draft] = useState(() => {
    if (existing) return null
    try {
      const saved = JSON.parse(localStorage.getItem(draftKey) || 'null')
      return saved?.day === localDate() && saved.d?.text ? saved as { id: string; date: string; shift: Shift | ''; d: MastermindData } : null
    } catch { return null }
  })
  const [id] = useState(() => existing?.id || draft?.id || crypto.randomUUID())
  const [date, setDate] = useState(existing?.mm_date || draft?.date || localDate())
  const [shift, setShift] = useState<Shift | ''>(existing?.shift || draft?.shift || '')
  const [d, setD] = useState<MastermindData>(() => existing?.data || draft?.d || { ...blank(), text: { lead_on_duty: leads.includes(mine) ? mine : '' } })
  const [weekly, setWeekly] = useState<{ focus?: string; great?: string } | null>(null)
  const [lastNote, setLastNote] = useState<ShiftNote | null>(null)
  const [concerns, setConcerns] = useState<ShiftNote[]>([])
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    supabase.rpc('current_focus').then(({ data }) => {
      setWeekly(data || null)
      // The focus comes from the manager meeting. Fill it in on a new sheet.
      if (data?.focus && !existing) setD(x => ({ ...x, text: { ...x.text, focus: x.text.focus || data.focus, great: x.text.great || data.great || '' } }))
    })
    Promise.all([loadLatest(), loadWeek(mondayOf(localDate()))])
      .then(([l, w]) => { setLastNote(l); setConcerns(w.filter(n => !isNone(n.team_concerns))) })
      .catch(e => setError(`Could not load the shift notes: ${e.message}`))
  }, [existing])

  useEffect(() => {
    if (existing) return
    try { localStorage.setItem(draftKey, JSON.stringify({ day: localDate(), id, date, shift, d })) } catch { /* storage unavailable */ }
  }, [existing, draftKey, id, date, shift, d])
  const clearDraft = () => { try { localStorage.removeItem(draftKey) } catch { /* storage unavailable */ } }

  const set = (k: Field, v: string) => setD(x => ({ ...x, text: { ...x.text, [k]: v } }))
  const append = (k: Field, v: string) => setD(x => ({ ...x, text: { ...x.text, [k]: x.text[k]?.trim() ? `${x.text[k]!.trim()}\n${v}` : v } }))
  const f = (k: Field, label: string, big = false, ph = '') => (
    <label key={k}><span style={lab}>{label}</span>{big
      ? <textarea aria-label={label} rows={2} placeholder={ph} value={d.text[k] || ''} onChange={e => set(k, e.target.value)} style={{ ...input, resize: 'vertical' }} />
      : <input aria-label={label} placeholder={ph} value={d.text[k] || ''} onChange={e => set(k, e.target.value)} style={input} />}</label>
  )
  const pick = (k: Field, label: string, options: string[]) => (
    <label key={k}><span style={lab}>{label}</span><select aria-label={label} value={d.text[k] || ''} onChange={e => set(k, e.target.value)} style={input}><option value="">Choose</option>{[...new Set([...options, d.text[k] || ''])].filter(Boolean).map(o => <option key={o}>{o}</option>)}</select></label>
  )

  const taken = all.find(m => m.id !== id && m.mm_date === date && m.shift === shift)
  const earlier = all.find(m => m.id !== id && m.mm_date <= date)

  async function save() {
    if (!date || !shift) { setError('Choose the date and shift.'); return }
    if (taken) { setError(`There’s already a Mastermind for ${prettyDate(date)}, ${shift}. Go back and edit that one.`); return }
    if (!d.text.focus?.trim()) { setError('Add this week’s focus.'); return }
    setSaving(true); setError('')
    const { error: e } = await supabase.rpc('save_mastermind', { p_id: id, p_version: existing?.version || 0, p_date: date, p_shift: shift, p_data: d })
    setSaving(false)
    if (e) setError(`Not saved: ${e.message}. What you typed is still here.`)
    else { if (!existing) clearDraft(); onSaved(id) }
  }

  const private_ = (title: string, children: ReactNode) => (
    <div style={{ background: '#f8f1dc', borderRadius: 10, padding: '10px 14px', fontSize: 14 }}>
      <strong style={{ color: '#543c2d' }}>{title}</strong>
      <span style={{ display: 'block', fontSize: 12, color: '#6b5a49' }}>Only Leads and Admins see this box. Use only what the whole team should see.</span>
      {children}
    </div>
  )

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: 20 }}>
      <h1 style={{ margin: '0 0 4px', fontSize: 28, color: '#f37029' }}>{existing ? 'Edit Mastermind' : 'New Mastermind'}</h1>
      <p style={{ margin: '0 0 12px', fontSize: 15, color: 'var(--theme-text)' }}>Everything you save here is visible to the whole team. Leave anything blank and it won&rsquo;t show.</p>

      <div style={card}>
        <div style={two}>
          <label><span style={lab}>Date</span><input aria-label="Date" type="date" value={date} onChange={e => setDate(e.target.value)} style={input} /></label>
          <div role="group" aria-label="Shift"><span style={lab}>Shift</span><div style={{ display: 'flex', gap: 6 }}>{SHIFTS.map(s => <button key={s} type="button" aria-pressed={shift === s} onClick={() => setShift(s)} style={chip(shift === s)}>{s}</button>)}</div></div>
          {pick('led_by', 'Led by', team)}{pick('lead_on_duty', 'Lead on duty', leads)}
        </div>
        {taken && <p style={{ margin: '10px 0 0', fontSize: 14, color: '#7a5b00' }}>There&rsquo;s already a Mastermind for that shift. Go back and edit that one.</p>}
        {!existing && <div style={{ ...two, marginTop: 14, alignItems: 'end' }}>
          {earlier && <button type="button" onClick={() => setD(x => { const c = carryOver(earlier.data); return { ...c, text: { ...c.text, focus: x.text.focus || earlier.data.text.focus, great: x.text.great || earlier.data.text.great, led_by: x.text.led_by, lead_on_duty: x.text.lead_on_duty } } })} style={{ ...chip(false), borderRadius: 8 }}>Start from {prettyDate(earlier.mm_date)}, {earlier.shift}</button>}
          <label><span style={lab}>Or use a First Seven Shifts starter</span><select aria-label="Starter" value="" onChange={e => { const s = STARTERS[Number(e.target.value)]; if (s) setD(x => ({ ...x, text: { ...x.text, focus: x.text.focus || STARTER_FOCUS, angle: s.angle }, practice: [{ guest: s.guest, we: s.we }] })) }} style={input}><option value="">Choose a day</option>{STARTERS.map((s, i) => <option key={i} value={i}>Day {i + 1}: {s.angle.split('. ')[0]}</option>)}</select></label>
        </div>}
      </div>

      <Part n="1" title="Start With a Win" min="1 min" hint="What did a teammate do for a guest last shift? Say the name. Say what they did.">
        {f('win', 'The win', true)}
        {lastNote && !isNone(lastNote.wins) && private_(`Wins from the last shift note (${prettyDate(lastNote.shift_date)}, ${lastNote.shift})`, <div style={{ marginTop: 4 }}>{lastNote.wins} <button type="button" aria-label="Use this win" onClick={() => append('win', lastNote.wins)} style={linkBtn}>Use</button></div>)}
      </Part>

      <Part n="2" title="This Week’s Focus" min="2 min" hint={weekly?.focus ? 'This comes from the weekly AGM meeting. Translate it for your team. Do not replace it.' : 'No focus from the AGM meeting yet, so add your own or use a starter.'}>
        {weekly?.focus ? <div><span style={lab}>The focus</span><p style={{ margin: 0, fontSize: 18, fontFamily: 'Cooper Black, serif', color: '#2e6330' }}>{d.text.focus || weekly.focus}</p></div> : f('focus', 'The focus')}
        {f('angle', 'Today’s angle', true)}{f('why', 'Why guests feel it', true)}{f('great', 'Great looks like', true)}
      </Part>

      <Part n="3" title="Product Spotlight" min="3 min" hint="Stay in one category all week. The leader goes first, then one budtender tells it back.">
        <div style={two}>{f('product', 'Product')}{pick('category', 'Category', CATEGORIES)}</div>
        {f('story', 'The grower or brand story', true)}
        <div style={two}>{f('label', 'What is on the label', true, 'THC / CBD, serving size, package size')}{f('used', 'How it is used and how long it takes to feel', true)}{f('goes_with', 'What goes well with it', true)}{f('say', 'How I say it to a guest', true)}</div>
      </Part>

      <Part n="4" title="Practice It" min="2 min" hint="Leader shows it once. Then two people role-play it. Give one piece of feedback.">
        {d.practice.map((p, i) => (
          <div key={i} style={two}>
            <label><span style={lab}>The guest says or does</span><textarea aria-label={`Guest ${i + 1}`} rows={2} value={p.guest} onChange={e => setD(x => ({ ...x, practice: x.practice.map((q, j) => j === i ? { ...q, guest: e.target.value } : q) }))} style={{ ...input, resize: 'vertical' }} /></label>
            <label><span style={lab}>We say or do</span><textarea aria-label={`We ${i + 1}`} rows={2} value={p.we} onChange={e => setD(x => ({ ...x, practice: x.practice.map((q, j) => j === i ? { ...q, we: e.target.value } : q) }))} style={{ ...input, resize: 'vertical' }} /></label>
          </div>
        ))}
        {d.practice.length < 3 && <button type="button" onClick={() => setD(x => ({ ...x, practice: [...x.practice, { guest: '', we: '' }] }))} style={{ ...linkBtn, justifySelf: 'start' }}>+ Another round</button>}
      </Part>

      <Part n="5" title="Know the Shift" min="2 min">
        {lastNote && private_(`Last shift’s top three (${prettyDate(lastNote.shift_date)}, ${lastNote.shift})`, lastNote.top_three.map((t, i) => <div key={i} style={{ marginTop: 4 }}>{t} <button type="button" aria-label={`Use top three ${i + 1}`} onClick={() => append('from_note', t)} style={linkBtn}>Use</button></div>))}
        {f('from_note', 'From last shift’s note', true)}{f('goal', 'Our goal today')}
        <div style={two}>{f('out', 'Out of stock today')}{f('instead', 'Offer instead')}{f('new', 'New on the shelf')}{f('promos', 'Promos running')}</div>
        <div style={two}>{f('floor', 'Sales floor')}{f('vault', 'Vault / fulfillment')}{f('cross', 'Crosses over when one side gets busy')}{f('phones', 'Phones and online orders')}</div>
        <div><span style={lab}>When the floor is slow, we</span><div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>{SLOW.map(s => { const on = d.slow.includes(s); return <button key={s} type="button" aria-pressed={on} onClick={() => setD(x => ({ ...x, slow: on ? x.slow.filter(y => y !== s) : [...x.slow, s] }))} style={chip(on)}>{s}</button> })}</div></div>
        <div style={two}>{f('passport', 'Passport module with')}{f('slow_other', 'Other')}</div>
      </Part>

      <Part n="" title="You Asked. Here Is the Answer." hint="Close out one team concern. If the answer is still coming, say who has it and when.">
        {concerns.length > 0 && private_('This week’s concerns from the shift notes', concerns.map(n => <div key={n.id} style={{ marginTop: 4 }}>{n.team_concerns} <button type="button" aria-label={`Use concern from ${prettyDate(n.shift_date)} ${n.shift}`} onClick={() => set('asked', n.team_concerns)} style={linkBtn}>Use</button></div>))}
        {f('asked', 'You asked', true)}{f('answer', 'The answer, or who has it and by when', true)}
      </Part>

      {error && <div role="alert" style={{ ...card, background: '#fdecea', color: '#b71c1c' }}>{error}</div>}
      <div style={{ display: 'flex', gap: 10, marginBottom: 40 }}>
        <button type="button" disabled={saving} onClick={save} style={{ flex: 1, background: '#3a7b3c', color: '#fff', border: 'none', borderRadius: 10, padding: 15, fontSize: 17, fontFamily: 'Cooper Black, serif', cursor: 'pointer', opacity: saving ? 0.6 : 1 }}>{saving ? 'Saving...' : 'Save and share with the team'}</button>
        <button type="button" disabled={saving} onClick={() => { if (!existing) clearDraft(); onCancel() }} style={{ background: '#fff', color: '#3d3229', border: '1px solid #c9bdae', borderRadius: 10, padding: '15px 18px', fontSize: 15, fontFamily: 'inherit', cursor: 'pointer' }}>Cancel</button>
      </div>
    </div>
  )
}
