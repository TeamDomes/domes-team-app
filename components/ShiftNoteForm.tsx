'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import { supabase } from '@/lib/supabase'
import type { Me } from '@/lib/learning/data'
import { FIELDS, SHIFTS, localDate, type ActionItem, type Shift, type ShiftNote, type TextField } from '@/lib/shiftNotes'

interface DrawerRow { register: string; amount: string; kind: 'short' | 'over' }
interface ActionRow { id: string; what: string; owner_name: string; due_date: string }
interface Draft {
  id: string
  shift_date: string
  shift: Shift | ''
  top: string[]
  text: Record<TextField, string>
  balanced: boolean | null
  drawers: DrawerRow[]
  actions: ActionRow[]
}

const card: CSSProperties = { background: '#fff', borderRadius: 14, padding: '16px 18px', marginBottom: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.1)', color: '#3d3229' }
const input: CSSProperties = { width: '100%', boxSizing: 'border-box', padding: '10px 12px', borderRadius: 8, border: '1px solid #c9bdae', fontSize: 16, fontFamily: 'inherit', background: '#fff', color: '#2b2118' }
const label: CSSProperties = { display: 'block', fontFamily: 'Cooper Black, serif', fontSize: 16, color: '#543c2d' }
const hint: CSSProperties = { margin: '2px 0 8px', fontSize: 13, color: '#7a6a5c' }
const chip = (on: boolean): CSSProperties => ({ padding: '9px 16px', borderRadius: 20, fontSize: 14, cursor: 'pointer', fontFamily: 'inherit', border: '1px solid ' + (on ? '#3a7b3c' : '#c9bdae'), background: on ? '#3a7b3c' : '#fff', color: on ? '#fff' : '#3d3229' })
const linkBtn: CSSProperties = { background: 'none', border: 'none', color: '#2e6330', fontSize: 14, fontWeight: 700, cursor: 'pointer', padding: '8px 0', fontFamily: 'inherit' }

const emptyText = () => Object.fromEntries(FIELDS.map(f => [f.key, ''])) as Record<TextField, string>
const newDrawer = (): DrawerRow => ({ register: '', amount: '', kind: 'short' })

function startingDraft(note: ShiftNote | null, actions: ActionItem[]): Draft {
  if (!note) return { id: crypto.randomUUID(), shift_date: localDate(), shift: '', top: ['', '', ''], text: emptyText(), balanced: null, drawers: [newDrawer()], actions: [] }
  return {
    id: note.id, shift_date: note.shift_date, shift: note.shift,
    top: [0, 1, 2].map(i => note.top_three[i] || ''),
    text: Object.fromEntries(FIELDS.map(f => [f.key, note[f.key]])) as Record<TextField, string>,
    balanced: note.drawers_balanced,
    drawers: note.drawers.length ? note.drawers.map(d => ({ ...d, amount: String(d.amount) })) : [newDrawer()],
    actions: actions.map(a => ({ id: a.id, what: a.what, owner_name: a.owner_name, due_date: a.due_date })),
  }
}

/** What still needs filling in before the note can be saved */
function missing(d: Draft): string[] {
  const out: string[] = []
  if (!d.shift_date) out.push('Date')
  if (!d.shift) out.push('Shift')
  if (!d.top.some(t => t.trim())) out.push('At least one thing the next shift needs to know')
  for (const f of FIELDS) if (!d.text[f.key].trim()) out.push(f.label)
  if (d.balanced === null) out.push('Cash drawers')
  if (d.balanced === false && d.drawers.some(x => !x.register.trim() || !(parseFloat(x.amount) > 0))) out.push('Register and amount for each drawer that was off')
  if (d.actions.some(a => !a.what.trim() || !a.owner_name || !a.due_date)) out.push('What, who and deadline for each action item')
  return out
}

export default function ShiftNoteForm({ me, team, note, actions, onCancel, onSaved }: {
  me: Me; team: string[]; note: ShiftNote | null; actions: ActionItem[]
  onCancel: () => void; onSaved: (id: string, date: string) => void
}) {
  const draftKey = `shift-note-draft-${me.id}`
  const [d, setD] = useState<Draft>(() => {
    if (!note) {
      try {
        const saved = JSON.parse(localStorage.getItem(draftKey) || 'null')
        if (saved?.id && saved.text) return saved
      } catch { /* no usable draft */ }
    }
    return startingDraft(note, actions)
  })
  const [resumed, setResumed] = useState(() => !note && (d.top.some(Boolean) || Object.values(d.text).some(Boolean)))
  const [showMissing, setShowMissing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [duplicate, setDuplicate] = useState('')
  const [focus, setFocus] = useState<{ focus?: string; great?: string } | null>(null)

  useEffect(() => { supabase.rpc('current_focus').then(({ data }) => setFocus(data || null)) }, [])

  // Keep an unfinished new note if the page is closed or refreshed
  useEffect(() => {
    if (note) return
    try { localStorage.setItem(draftKey, JSON.stringify(d)) } catch { /* storage unavailable */ }
  }, [d, note, draftKey])

  // Someone may already have written this shift's note
  useEffect(() => {
    let current = true
    setDuplicate('')
    if (d.shift && d.shift_date) {
      supabase.from('shift_notes').select('id, lead_name').eq('shift_date', d.shift_date).eq('shift', d.shift).neq('id', d.id)
        .then(({ data }) => { if (current && data?.length) setDuplicate(data[0].lead_name) })
    }
    return () => { current = false }
  }, [d.shift, d.shift_date, d.id])

  const set = (patch: Partial<Draft>) => setD(prev => ({ ...prev, ...patch }))
  const setRow = <T,>(rows: T[], i: number, patch: Partial<T>) => rows.map((r, j) => j === i ? { ...r, ...patch } : r)
  const clearDraft = () => { try { localStorage.removeItem(draftKey) } catch { /* storage unavailable */ } }
  const gaps = missing(d)

  async function save() {
    if (gaps.length) { setShowMissing(true); return }
    setSaving(true); setError('')
    const { error: e } = await supabase.rpc('save_shift_note', {
      p_id: d.id,
      p_note: {
        shift_date: d.shift_date, shift: d.shift,
        top_three: d.top.map(t => t.trim()).filter(Boolean),
        ...Object.fromEntries(FIELDS.map(f => [f.key, d.text[f.key].trim()])),
        drawers_balanced: d.balanced,
        drawers: d.balanced ? [] : d.drawers.map(x => ({ register: x.register.trim(), amount: parseFloat(x.amount), kind: x.kind })),
      },
      p_actions: d.actions.map(a => ({ ...a, what: a.what.trim() })),
    })
    setSaving(false)
    if (e) { setError(`Your note didn’t save: ${e.message}. Nothing you typed is lost. Try again.`); return }
    if (!note) clearDraft()
    onSaved(d.id, d.shift_date)
  }

  return (
    <div style={{ maxWidth: 680, margin: '0 auto', padding: 20 }}>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css" />
      <h1 style={{ margin: '0 0 14px', fontSize: 28, color: '#f37029' }}>{note ? 'Edit shift note' : 'Write a shift note'}</h1>

      {resumed && (
        <div style={{ ...card, background: '#fff3cd', color: '#5f4700', fontSize: 14 }}>
          This is the note you started earlier. Check the date and shift.{' '}
          <button type="button" onClick={() => { setD(startingDraft(null, [])); setResumed(false) }} style={{ ...linkBtn, padding: 0, color: '#5f4700', textDecoration: 'underline' }}>Start over</button>
        </div>
      )}

      <div style={{ ...card, background: '#b71c1c', color: '#fff', fontSize: 14, lineHeight: 1.5 }}>
        <strong style={{ fontSize: 15 }}>Don&rsquo;t wait for the note. Call right away:</strong><br />
        David <a href="tel:+19146198298" style={{ color: '#fff', fontWeight: 700, whiteSpace: 'nowrap' }}>914-619-8298</a>
        {' · '}Jennie <a href="tel:+19176281150" style={{ color: '#fff', fontWeight: 700, whiteSpace: 'nowrap' }}>917-628-1150</a><br />
        For suspected theft, an ID or underage sale concern, an injury or threat, an inspector at the door, or a count you can&rsquo;t explain. In an emergency, call 911 first.
      </div>

      <div style={{ ...card, background: '#fff3cd', color: '#5f4700', fontSize: 14, lineHeight: 1.5 }}>
        <strong>All Leads and AGMs can read this note.</strong> Anything really sensitive should go straight to Jennie and David in a private Slack message.
      </div>

      <div style={card}>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <div style={{ flex: '1 1 160px' }}>
            <label htmlFor="sn-date" style={{ ...label, marginBottom: 6 }}>Date</label>
            <input id="sn-date" type="date" max={localDate()} value={d.shift_date} onChange={e => set({ shift_date: e.target.value })} style={input} />
          </div>
          <div role="group" aria-label="Shift">
            <span style={{ ...label, marginBottom: 6 }}>Shift</span>
            <div style={{ display: 'flex', gap: 6 }}>
              {SHIFTS.map(s => <button key={s} type="button" aria-pressed={d.shift === s} onClick={() => set({ shift: s })} style={chip(d.shift === s)}>{s}</button>)}
            </div>
          </div>
        </div>
        <p style={{ ...hint, margin: '10px 0 0' }}>Lead on duty: <strong>{me.full_name}</strong></p>
        {duplicate && <p style={{ margin: '8px 0 0', fontSize: 14, color: '#7a5b00' }}>{duplicate} already wrote a note for this shift. You can still add yours.</p>}
      </div>

      <div style={card}>
        <span style={label}>Three things the next shift needs to know</span>
        <p style={hint}>The next lead reads these first.</p>
        {d.top.map((t, i) => (
          <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 8 }}>
            <span style={{ fontFamily: 'Cooper Black, serif', color: '#f37029', width: 14 }}>{i + 1}</span>
            <input aria-label={`Thing ${i + 1}`} value={t} onChange={e => set({ top: d.top.map((x, j) => j === i ? e.target.value : x) })} style={input} />
          </div>
        ))}
      </div>

      {FIELDS.map(f => (
        <div key={f.key} style={card}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'flex-start' }}>
            <label htmlFor={`sn-${f.key}`} style={label}><i className={`ti ${f.icon}`} aria-hidden="true" /> {f.label}</label>
            <button type="button" aria-label={`None for ${f.label}`} aria-pressed={d.text[f.key] === 'None'} onClick={() => set({ text: { ...d.text, [f.key]: d.text[f.key] === 'None' ? '' : 'None' } })} style={{ ...chip(d.text[f.key] === 'None'), padding: '5px 14px', flexShrink: 0 }}>None</button>
          </div>
          {f.key === 'focus' && focus?.focus && <p style={{ margin: '4px 0 6px', fontSize: 15 }}><strong>{focus.focus}</strong>{focus.great ? `: ${focus.great}` : ''}</p>}
          <p style={hint}>{f.hint}</p>
          <textarea id={`sn-${f.key}`} rows={2} placeholder={`Example: ${f.example}`} value={d.text[f.key]} onChange={e => set({ text: { ...d.text, [f.key]: e.target.value } })} style={{ ...input, resize: 'vertical', minHeight: 68 }} />
        </div>
      ))}

      <div style={card}>
        <span style={{ ...label, marginBottom: 8 }}><i className="ti ti-cash" aria-hidden="true" /> Cash drawers</span>
        <div style={{ display: 'flex', gap: 6 }}>
          <button type="button" aria-pressed={d.balanced === true} onClick={() => set({ balanced: true })} style={chip(d.balanced === true)}>Balanced</button>
          <button type="button" aria-pressed={d.balanced === false} onClick={() => set({ balanced: false })} style={chip(d.balanced === false)}>Over or short</button>
        </div>
        {d.balanced === false && <div style={{ marginTop: 12 }}>
          {d.drawers.map((x, i) => (
            <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
              <input aria-label="Register" placeholder="Register" value={x.register} onChange={e => set({ drawers: setRow(d.drawers, i, { register: e.target.value }) })} style={{ ...input, flex: '1 1 90px', width: 'auto', minWidth: 0 }} />
              <input aria-label="Amount in dollars" placeholder="$ amount" type="number" min="0" step="0.01" inputMode="decimal" value={x.amount} onChange={e => set({ drawers: setRow(d.drawers, i, { amount: e.target.value }) })} style={{ ...input, flex: '1 1 90px', width: 'auto', minWidth: 0 }} />
              <select aria-label="Over or short" value={x.kind} onChange={e => set({ drawers: setRow(d.drawers, i, { kind: e.target.value as 'short' | 'over' }) })} style={{ ...input, flex: '0 0 92px', width: 92 }}><option value="short">short</option><option value="over">over</option></select>
              {d.drawers.length > 1 && <button type="button" aria-label="Remove register" onClick={() => set({ drawers: d.drawers.filter((_, j) => j !== i) })} style={{ ...linkBtn, color: '#b71c1c' }}>Remove</button>}
            </div>
          ))}
          <button type="button" onClick={() => set({ drawers: [...d.drawers, newDrawer()] })} style={linkBtn}>+ Another register</button>
        </div>}
      </div>

      <div style={card}>
        <span style={label}>Needs action</span>
        <p style={hint}>Every item gets a name and a deadline. Leave it empty if there&rsquo;s nothing.</p>
        {d.actions.map((a, i) => (
          <div key={a.id} style={{ border: '1px solid #e9e3d8', borderRadius: 10, padding: 10, marginBottom: 10 }}>
            <input aria-label="What needs to happen" placeholder="What needs to happen" value={a.what} onChange={e => set({ actions: setRow(d.actions, i, { what: e.target.value }) })} style={{ ...input, marginBottom: 8 }} />
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
              <select aria-label="Who" value={a.owner_name} onChange={e => set({ actions: setRow(d.actions, i, { owner_name: e.target.value }) })} style={{ ...input, flex: '1 1 130px', width: 'auto', minWidth: 0 }}>
                <option value="">Who?</option>
                {[...new Set([...team, a.owner_name])].filter(Boolean).map(n => <option key={n} value={n}>{n}</option>)}
              </select>
              <input aria-label="Deadline" type="date" value={a.due_date} onChange={e => set({ actions: setRow(d.actions, i, { due_date: e.target.value }) })} style={{ ...input, flex: '1 1 130px', width: 'auto', minWidth: 0 }} />
              <button type="button" onClick={() => set({ actions: d.actions.filter((_, j) => j !== i) })} style={{ ...linkBtn, color: '#b71c1c' }}>Remove</button>
            </div>
          </div>
        ))}
        <button type="button" onClick={() => set({ actions: [...d.actions, { id: crypto.randomUUID(), what: '', owner_name: '', due_date: localDate(1) }] })} style={linkBtn}>+ Add an action item</button>
      </div>

      <p style={{ ...card, fontSize: 13, color: '#6b5a49' }}>Just the facts. Leave out guests&rsquo; full names, ID details and health information.</p>

      {showMissing && gaps.length > 0 && (
        <div role="alert" style={{ ...card, background: '#fff3cd', color: '#5f4700' }}>
          <strong>Still needed</strong> (tap None if there&rsquo;s nothing to report):
          <ul style={{ margin: '6px 0 0', paddingLeft: 20 }}>{gaps.map(g => <li key={g}>{g}</li>)}</ul>
        </div>
      )}
      {error && <div role="alert" style={{ ...card, background: '#fdecea', color: '#b71c1c' }}>{error}</div>}

      <div style={{ display: 'flex', gap: 10, marginBottom: 40 }}>
        <button type="button" disabled={saving} onClick={save} style={{ flex: 1, background: '#3a7b3c', color: '#fff', border: 'none', borderRadius: 10, padding: 15, fontSize: 17, fontFamily: 'Cooper Black, serif', cursor: 'pointer', opacity: saving ? 0.6 : 1 }}>{saving ? 'Saving...' : 'Save shift note'}</button>
        <button type="button" disabled={saving} onClick={onCancel} style={{ background: '#fff', color: '#3d3229', border: '1px solid #c9bdae', borderRadius: 10, padding: '15px 18px', fontSize: 15, fontFamily: 'inherit', cursor: 'pointer' }}>{note ? 'Cancel' : 'Finish later'}</button>
      </div>
    </div>
  )
}
