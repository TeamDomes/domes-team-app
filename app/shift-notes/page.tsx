'use client'

import { useCallback, useEffect, useState, type CSSProperties } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import MoodWrapper from '@/components/MoodWrapper'
import ShiftNoteForm from '@/components/ShiftNoteForm'
import { loadMe, isTrainer, type Me } from '@/lib/learning/data'
import {
  FIELDS, isNone, drawerText, localDate, mondayOf, addDays, prettyDate, loadWeek, loadLatest, loadActions,
  type ShiftNote, type ActionItem,
} from '@/lib/shiftNotes'

const card: CSSProperties = { background: '#fff', borderRadius: 14, padding: '18px 20px', marginBottom: 14, boxShadow: '0 2px 8px rgba(0,0,0,0.1)', color: '#3d3229' }
const pill: CSSProperties = { background: 'rgba(255,255,255,0.92)', border: '1px solid rgba(0,0,0,0.12)', padding: '8px 16px', borderRadius: 20, fontSize: 13, color: '#333', textDecoration: 'none', boxShadow: '0 2px 6px rgba(0,0,0,0.1)', display: 'inline-block', cursor: 'pointer', fontFamily: 'inherit' }
const cardTitle: CSSProperties = { margin: '0 0 10px', fontSize: 18, color: '#543c2d' }
const greenBtn: CSSProperties = { background: '#3a7b3c', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 20px', fontSize: 15, fontFamily: 'Cooper Black, serif', cursor: 'pointer' }

export default function ShiftNotesPage() {
  const router = useRouter()
  const [me, setMe] = useState<Me | null>(null)
  const [canMarkRead, setCanMarkRead] = useState(false)
  const [team, setTeam] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [week, setWeek] = useState(mondayOf(localDate()))
  const [notes, setNotes] = useState<ShiftNote[]>([])
  const [latest, setLatest] = useState<ShiftNote | null>(null)
  const [actions, setActions] = useState<ActionItem[]>([])
  const [view, setView] = useState<'notes' | 'patterns'>('notes')
  const [openId, setOpenId] = useState<string | null>(null)
  const [editing, setEditing] = useState<ShiftNote | 'new' | null>(null)
  const [busy, setBusy] = useState(false)
  const [slackWarning, setSlackWarning] = useState('')

  const refresh = useCallback(async (monday: string) => {
    try {
      const [w, l] = await Promise.all([loadWeek(monday), loadLatest()])
      const a = await loadActions([...new Set([...w.map(n => n.id), ...(l ? [l.id] : [])])])
      setNotes(w); setLatest(l); setActions(a); setError('')
    } catch (e: any) {
      setError(`Could not load shift notes: ${e.message}`)
    }
  }, [])

  useEffect(() => {
    async function load() {
      const m = await loadMe()
      if (!m) { router.push('/login'); return }
      setMe(m)
      if (isTrainer(m.role)) {
        const [{ data: t }, { data: reader }] = await Promise.all([
          supabase.from('team').select('full_name, is_active').order('full_name'),
          supabase.rpc('is_note_reader'),
        ])
        setTeam((t || []).filter((x: any) => x.is_active !== false).map((x: any) => x.full_name))
        setCanMarkRead(reader === true)
        await refresh(mondayOf(localDate()))
      }
      setLoading(false)
    }
    load()
  }, [router, refresh])

  async function run(fn: string, args: Record<string, unknown>) {
    setBusy(true)
    const { error: e } = await supabase.rpc(fn, args)
    if (e) setError(`That didn’t save: ${e.message}`)
    else await refresh(week)
    setBusy(false)
  }

  async function notifyOwners(id: string) {
    setSlackWarning('')
    let failed = ['Jennie', 'David']
    try {
      const { data: { session } } = await supabase.auth.getSession()
      const res = await fetch('/api/shift-notes/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session?.access_token}` },
        body: JSON.stringify({ id }),
      })
      if (res.ok) return
      const body = await res.json()
      if (body.failed?.length) failed = body.failed
    } catch { /* fall through to the warning */ }
    setSlackWarning(`Your note is saved, but the Slack message to ${failed.join(' and ')} didn’t go out. Let them know it’s in.`)
  }

  function changeWeek(monday: string) {
    setWeek(monday); setOpenId(null); refresh(monday)
  }

  if (loading) return <MoodWrapper><p style={{ textAlign: 'center', paddingTop: 120, color: 'var(--theme-text)', fontSize: 18 }}>Loading shift notes...</p></MoodWrapper>
  if (!isTrainer(me?.role)) return (
    <MoodWrapper><div style={{ maxWidth: 500, margin: '0 auto', padding: '80px 20px', textAlign: 'center' }}>
      <div style={card}>Shift Notes are for Leads and Admins. <a href="/dashboard" style={{ color: '#3a7b3c' }}>Back to the dashboard</a></div>
    </div></MoodWrapper>
  )

  if (editing) return (
    <MoodWrapper>
      <ShiftNoteForm
        me={me!} team={team}
        note={editing === 'new' ? null : editing}
        actions={editing === 'new' ? [] : actions.filter(a => a.note_id === editing.id)}
        onCancel={() => setEditing(null)}
        onSaved={async (id, date) => {
          if (editing === 'new') notifyOwners(id)
          const monday = mondayOf(date)
          setEditing(null); setWeek(monday); setView('notes'); setOpenId(id)
          await refresh(monday)
          window.scrollTo(0, 0)
        }}
      />
    </MoodWrapper>
  )

  const today = localDate()
  const openActions = actions.filter(a => !a.done_at)
  const thisWeek = mondayOf(today)

  const actionRow = (a: ActionItem) => {
    const late = !a.done_at && a.due_date < today
    return (
      <label key={a.id} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '9px 0', borderTop: '1px solid #f0ebe2', cursor: 'pointer' }}>
        <input type="checkbox" checked={!!a.done_at} disabled={busy} onChange={e => run('set_shift_action_done', { p_id: a.id, p_done: e.target.checked })} style={{ width: 20, height: 20, marginTop: 1, accentColor: '#3a7b3c', flexShrink: 0 }} />
        <span style={{ flex: 1, minWidth: 0, fontSize: 15, overflowWrap: 'anywhere', textDecoration: a.done_at ? 'line-through' : undefined, color: a.done_at ? '#8a7f74' : undefined }}>
          {a.what}
          <span style={{ display: 'block', fontSize: 13, color: late ? '#b71c1c' : '#7a6a5c', fontWeight: late ? 700 : 400 }}>
            {a.owner_name} · {late ? 'overdue, was due' : 'due'} {prettyDate(a.due_date)}{a.done_at ? ` · done by ${a.done_by_name}` : ''}
          </span>
        </span>
      </label>
    )
  }

  const topThree = (n: ShiftNote) => (
    <ol style={{ margin: 0, paddingLeft: 22, fontSize: 16, lineHeight: 1.5, overflowWrap: 'anywhere' }}>
      {n.top_three.map((t, i) => <li key={i} style={{ marginBottom: 4 }}>{t}</li>)}
    </ol>
  )

  const patternRows = [
    ...FIELDS.map(f => ({
      label: f.label, icon: f.icon,
      rows: notes.filter(n => !isNone(n[f.key])).map(n => ({ n, text: n[f.key] })),
    })),
    { label: 'Cash drawers over or short', icon: 'ti-cash', rows: notes.filter(n => !n.drawers_balanced).map(n => ({ n, text: drawerText(n) })) },
  ]

  return (
    <MoodWrapper>
      <div style={{ maxWidth: 760, margin: '0 auto', padding: 20 }}>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css" />
        <div style={{ textAlign: 'right', marginBottom: 10 }}><a href="/dashboard" style={pill}>{'←'} Dashboard</a></div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 16 }}>
          <h1 style={{ margin: 0, fontSize: 30, color: '#f37029' }}>Shift Notes</h1>
          <button onClick={() => setEditing('new')} style={greenBtn}>+ Write a shift note</button>
        </div>
        {error && <div role="alert" style={{ ...card, background: '#fdecea', color: '#b71c1c' }}>{error}</div>}

        {slackWarning && <div role="alert" style={{ ...card, background: '#fff3cd', color: '#5f4700' }}>{slackWarning}</div>}

        {latest && (
          <div style={{ ...card, background: '#f4e6b4' }}>
            <h2 style={{ ...cardTitle, marginBottom: 2 }}>Read these first</h2>
            <p style={{ margin: '0 0 10px', fontSize: 13, color: '#6b5a49' }}>From the last note: {prettyDate(latest.shift_date)}, {latest.shift}, {latest.lead_name}</p>
            {topThree(latest)}
          </div>
        )}

        <div style={card}>
          <h2 style={cardTitle}>Needs action{openActions.length ? ` (${openActions.length})` : ''}</h2>
          {openActions.length ? openActions.map(actionRow) : <p style={{ margin: 0, fontSize: 15, color: '#7a6a5c' }}>Nothing open.</p>}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', margin: '22px 0 12px' }}>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <button aria-label="Previous week" onClick={() => changeWeek(addDays(week, -7))} style={{ ...pill, padding: '8px 12px' }}>{'←'}</button>
            <span style={{ ...pill, cursor: 'default' }}>{week === thisWeek ? 'This week' : `Week of ${prettyDate(week)}`}</span>
            <button aria-label="Next week" disabled={week >= thisWeek} onClick={() => changeWeek(addDays(week, 7))} style={{ ...pill, padding: '8px 12px', opacity: week >= thisWeek ? 0.4 : 1 }}>{'→'}</button>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {([['notes', 'By shift'], ['patterns', 'By topic']] as const).map(([v, l]) => (
              <button key={v} aria-pressed={view === v} onClick={() => setView(v)} style={{ ...pill, background: view === v ? '#543c2d' : pill.background, color: view === v ? '#fff' : '#333' }}>{l}</button>
            ))}
          </div>
        </div>

        {notes.length === 0 && <div style={{ ...card, textAlign: 'center', color: '#7a6a5c' }}>No shift notes for this week yet.</div>}

        {view === 'notes' && notes.map(n => {
          const open = openId === n.id
          const items = actions.filter(a => a.note_id === n.id)
          return (
            <div key={n.id} style={card}>
              <button aria-expanded={open} onClick={() => setOpenId(open ? null : n.id)} style={{ width: '100%', background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit', color: 'inherit', display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'center' }}>
                <span>
                  <span style={{ display: 'block', fontFamily: 'Cooper Black, serif', fontSize: 17, color: '#543c2d' }}>{prettyDate(n.shift_date)} · {n.shift}</span>
                  <span style={{ fontSize: 13, color: '#7a6a5c' }}>{n.lead_name}</span>
                </span>
                <span style={{ fontSize: 12, fontWeight: 700, padding: '4px 10px', borderRadius: 20, whiteSpace: 'nowrap', background: n.read_at ? '#e8f5e9' : '#fff3cd', color: n.read_at ? '#2e6330' : '#7a5b00' }}>{n.read_at ? `Read by ${n.read_by_name}` : 'Not read yet'}</span>
              </button>
              {open && (
                <div style={{ marginTop: 14 }}>
                  {topThree(n)}
                  {[...FIELDS.map(f => [f.label, n[f.key]]), ['Cash drawers', drawerText(n)]].map(([label, text]) => (
                    <div key={label} style={{ borderTop: '1px solid #f0ebe2', padding: '10px 0', marginTop: label === 'Wins' ? 12 : 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: '#543c2d' }}>{label}</div>
                      <div style={{ fontSize: 15, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', color: isNone(text) ? '#8a7f74' : undefined }}>{text}</div>
                    </div>
                  ))}
                  {items.length > 0 && <div style={{ borderTop: '1px solid #f0ebe2', paddingTop: 10 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: '#543c2d', marginBottom: 6 }}>Needs action</div>
                    {items.map(actionRow)}
                  </div>}
                  {!n.read_at && (canMarkRead || n.lead_id === me!.id) && (
                    <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
                      {canMarkRead && <button disabled={busy} onClick={() => run('mark_shift_note_read', { p_id: n.id })} style={greenBtn}>Mark as read</button>}
                      {n.lead_id === me!.id && <button onClick={() => { setEditing(n); window.scrollTo(0, 0) }} style={pill}>Edit</button>}
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}

        {view === 'patterns' && notes.length > 0 && patternRows.map(p => (
          <div key={p.label} style={card}>
            <h2 style={cardTitle}><i className={`ti ${p.icon}`} aria-hidden="true" /> {p.label}{p.rows.length ? ` (${p.rows.length})` : ''}</h2>
            {p.rows.length === 0 && <p style={{ margin: 0, fontSize: 15, color: '#7a6a5c' }}>Nothing this week.</p>}
            {p.rows.map(({ n, text }) => (
              <div key={n.id} style={{ borderTop: '1px solid #f0ebe2', padding: '9px 0' }}>
                <div style={{ fontSize: 13, color: '#7a6a5c' }}>{prettyDate(n.shift_date)} · {n.shift} · {n.lead_name}</div>
                <div style={{ fontSize: 15, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{text}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </MoodWrapper>
  )
}
