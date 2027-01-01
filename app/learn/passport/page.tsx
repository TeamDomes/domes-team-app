'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import MoodWrapper from '@/components/MoodWrapper'
import { PASSPORT_PAGES, ALWAYS, NEVER, RESOURCES, PASSPORT_VERSION, ADDON_PASSPORTS, addonTasks, type PassportTask, type PassportPage } from '@/lib/learning/passport'
import { getModule } from '@/lib/learning'
import { loadMe, loadLearnerData, passedSet, autoStamped, passportCount, isTrainer, activeSet, type Me, type Stamp, type Ack, type Assignment } from '@/lib/learning/data'

export default function PassportPage() {
  const router = useRouter()
  const [me, setMe] = useState<Me | null>(null)
  const [owner, setOwner] = useState<Me | null>(null) // whose passport we're looking at
  const [team, setTeam] = useState<Me[]>([])
  const [stamps, setStamps] = useState<Stamp[]>([])
  const [acks, setAcks] = useState<Ack[]>([])
  const [assignments, setAssignments] = useState<Assignment[]>([])
  const [passed, setPassed] = useState<Set<string>>(new Set())
  const [passedOn, setPassedOn] = useState<Map<string, string>>(new Map()) // module id -> date passed
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editing, setEditing] = useState<string | null>(null)
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)

  async function loadFor(member: Me) {
    setOwner(member)
    try {
      const d = await loadLearnerData(member.id)
      setStamps(d.stamps); setAcks(d.acks); setAssignments(d.assignments); setPassed(passedSet(d.progress)); setPassedOn(new Map(d.progress.filter(p => p.passed_at).map(p => [p.module_id, p.passed_at!]))); setError('')
    } catch (e: any) { setError(e.message) }
  }

  useEffect(() => {
    ;(async () => {
      const m = await loadMe()
      if (!m) { router.push('/login'); return }
      setMe(m)
      const wanted = new URLSearchParams(window.location.search).get('member')
      if (isTrainer(m.role)) {
        const { data } = await supabase.from('team').select('*').order('full_name')
        const active = ((data || []) as Me[]).filter(t => t.is_active !== false)
        setTeam(active)
        const target = active.find(t => t.id === wanted) || m
        await loadFor(target)
      } else {
        await loadFor(m)
      }
      setLoading(false)
    })()
  }, [router])

  if (loading || !owner) return <MoodWrapper><p style={{ textAlign: 'center', paddingTop: 120, color: '#387dac', fontSize: 18 }}>Opening passport...</p></MoodWrapper>

  const canStamp = isTrainer(me?.role) && me?.id !== owner.id
  const isAdmin = me?.role === 'Admin'
  const activeAddons = activeSet(assignments)

  async function toggleAddon(passportId: string, turnOn: boolean) {
    if (!me || !owner) return
    if (!turnOn && !confirm('Deactivate this passport? Stamps already earned are kept.')) return
    setBusy(true)
    if (turnOn) {
      const { data, error: e } = await supabase.from('passport_assignments').upsert({
        team_member_id: owner.id, passport_id: passportId, activated_by: me.id, activated_by_name: me.full_name, activated_at: new Date().toISOString(),
      }, { onConflict: 'team_member_id,passport_id' }).select().single()
      setBusy(false)
      if (e || !data) { setError('Could not activate: ' + (e?.message || 'no row returned')); return }
      setAssignments([...assignments.filter(a => a.passport_id !== passportId), data as Assignment])
    } else {
      const { error: e } = await supabase.from('passport_assignments').delete().eq('team_member_id', owner.id).eq('passport_id', passportId)
      setBusy(false)
      if (e) { setError('Could not deactivate: ' + e.message); return }
      setAssignments(assignments.filter(a => a.passport_id !== passportId))
    }
  }
  const stampMap = new Map(stamps.map(s => [s.task_id, s]))
  const pp = passportCount(stamps, passed, acks)

  async function stamp(task: PassportTask) {
    if (!me || !owner) return
    setBusy(true)
    const { data, error: e } = await supabase.from('passport_stamps').upsert({
      team_member_id: owner.id, task_id: task.id, signed_by: me.id, signed_by_name: me.full_name, notes: note.trim() || null, stamped_at: new Date().toISOString(),
    }, { onConflict: 'team_member_id,task_id' }).select().single()
    setBusy(false)
    if (e || !data) { setError('Stamp NOT saved: ' + (e?.message || 'no row returned')); return }
    setStamps([...stamps.filter(s => s.task_id !== task.id), data as Stamp]); setEditing(null); setNote('')
  }

  async function unstamp(task: PassportTask) {
    if (!owner || !confirm(`Remove the stamp for "${task.label}"?`)) return
    setBusy(true)
    const { error: e } = await supabase.from('passport_stamps').delete().eq('team_member_id', owner.id).eq('task_id', task.id)
    setBusy(false)
    if (e) { setError('Could not remove stamp: ' + e.message); return }
    setStamps(stamps.filter(s => s.task_id !== task.id))
  }

  const renderPage = (page: PassportPage) => {
        const done = page.tasks.filter(t => stampMap.has(t.id) || autoStamped(t, passed, acks)).length
        return (
          <div key={page.id} style={{ ...card, padding: 0, overflow: 'hidden', marginBottom: 16 }}>
            <div style={{ background: page.color, color: page.color === '#ffcb1f' ? '#543c2d' : '#fff', padding: '12px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <h2 style={{ margin: 0, fontSize: 19, textTransform: 'uppercase', letterSpacing: 0.5 }}>{page.title}</h2>
              <span style={{ fontSize: 13, opacity: 0.9 }}>{done}/{page.tasks.length}{page.totalTime ? ` · ${page.totalTime}` : ''}</span>
            </div>
            {page.id === 'always-never' && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, padding: '14px 18px 0' }}>
                <div><strong style={{ color: '#3a7b3c', letterSpacing: 1 }}>ALWAYS</strong><ul style={{ margin: '6px 0', paddingLeft: 18, fontSize: 14 }}>{ALWAYS.map(a => <li key={a}>{a}</li>)}</ul></div>
                <div><strong style={{ color: '#d32f2f', letterSpacing: 1 }}>NEVER</strong><ul style={{ margin: '6px 0', paddingLeft: 18, fontSize: 14 }}>{NEVER.map(a => <li key={a}>{a}</li>)}</ul></div>
              </div>
            )}
            {page.intro && <p style={{ margin: '12px 18px 0', fontSize: 13, color: '#7a6a5c' }}>{page.intro}</p>}
            <div style={{ padding: '6px 18px 14px' }}>
              {page.tasks.map(task => {
                const s = stampMap.get(task.id)
                const auto = !s && autoStamped(task, passed, acks)
                // An automatic stamp is dated the day the last quiz it needs was passed
                const autoDate = auto ? (task.autoModules || []).map(id => passedOn.get(id) || '').sort().pop() || null : null
                const lm = task.learnModule ? getModule(task.learnModule) : undefined
                return (
                  <div key={task.id} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '12px 0', borderBottom: '1px dashed #e8dfd2' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, color: '#2b2118', fontSize: 15 }}>{task.label}{task.minutes ? <span style={{ fontWeight: 400, color: '#aaa', fontSize: 12 }}> · {task.minutes} min</span> : null}</div>
                      {task.detail && <div style={{ fontSize: 13, color: '#6b5a4c', marginTop: 2 }}>{task.detail}</div>}
                      <div style={{ display: 'flex', gap: 12, marginTop: 4, flexWrap: 'wrap' }}>
                        {lm && <a href={`/learn/${lm.id}`} style={{ fontSize: 12, color: '#3a7b3c' }}>{passed.has(lm.id) ? '✓ ' : ''}Learn: {lm.title}</a>}
                        {task.link && <a href={task.link} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: '#387dac' }}>Open training <i className="ti ti-external-link" /></a>}
                      </div>
                      {s?.notes && <div style={{ fontSize: 13, color: '#543c2d', marginTop: 4, fontStyle: 'italic' }}>“{s.notes}”</div>}
                      {editing === task.id && (
                        <div style={{ marginTop: 8, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          <input value={note} onChange={e => setNote(e.target.value)} placeholder="Notes / example (optional)" style={{ flex: 1, minWidth: 180, padding: '7px 10px', border: '1px solid #ccc', borderRadius: 8, fontSize: 14 }} />
                          <button disabled={busy} onClick={() => stamp(task)} style={{ ...sbtn, background: page.color === '#ffcb1f' ? '#543c2d' : page.color }}>Stamp it</button>
                          <button onClick={() => { setEditing(null); setNote('') }} style={{ ...sbtn, background: '#999' }}>Cancel</button>
                        </div>
                      )}
                    </div>
                    {s || auto ? (
                      <StampMark color={page.color === '#ffcb1f' ? '#c8a84e' : page.color} date={s ? s.stamped_at : autoDate} by={s ? s.signed_by_name : 'Learning Zone'} auto={auto} onRemove={canStamp && s ? () => unstamp(task) : undefined} />
                    ) : canStamp && !task.autoModules?.length ? (
                      editing !== task.id && <button onClick={() => { setEditing(task.id); setNote('') }} style={{ ...sbtn, background: '#fff', color: '#543c2d', border: '1px dashed #c8a84e' }}><i className="ti ti-stamp" /> Stamp</button>
                    ) : (
                      <div style={{ width: 70, height: 70, borderRadius: '50%', border: '2px dashed #e0d6c8', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: '#c9bdae', textAlign: 'center' }}>{task.autoModules?.length ? 'auto' : ''}</div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )
  }

  return (
    <MoodWrapper>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css" />
      <div style={{ maxWidth: 820, margin: '0 auto', padding: '20px 16px 60px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
          <a href="/learn" style={pill}>{'←'} Learning Zone</a>
          {isTrainer(me?.role) && (
            <select value={owner.id} onChange={e => { const t = team.find(x => x.id === e.target.value); if (t) { loadFor(t); window.history.replaceState(null, '', `/learn/passport?member=${t.id}`) } }} style={{ ...pill, cursor: 'pointer' }}>
              {team.map(t => <option key={t.id} value={t.id}>{t.full_name}{t.id === me?.id ? ' (me)' : ''}</option>)}
            </select>
          )}
        </div>

        {/* Cover */}
        <div style={{ background: '#1f3b57', color: '#f4e6b4', borderRadius: 18, padding: '28px 24px', marginBottom: 18, boxShadow: '0 6px 18px rgba(0,0,0,0.25)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', right: -30, top: -30, width: 160, height: 160, borderRadius: '50%', border: '2px dashed rgba(244,230,180,0.25)' }} />
          <p style={{ margin: 0, letterSpacing: 3, fontSize: 12, textTransform: 'uppercase', opacity: 0.8 }}>Domes Dispensary</p>
          <h1 style={{ margin: '6px 0 2px', fontSize: 34, fontFamily: 'Cooper Black, serif', color: '#f4e6b4' }}>Training Passport</h1>
          <p style={{ margin: '0 0 16px', fontSize: 13, opacity: 0.75 }}>This passport will travel with you on your orientation journey.</p>
          <div style={{ fontFamily: 'Hanley Script, cursive', fontSize: 30, borderBottom: '1px solid rgba(244,230,180,0.5)', paddingBottom: 4, display: 'inline-block', minWidth: 240 }}>{owner.full_name}</div>
          <div style={{ display: 'flex', gap: 24, marginTop: 14, fontSize: 13, flexWrap: 'wrap' }}>
            {owner.hire_date && <span>Start date: {new Date(owner.hire_date + 'T12:00:00').toLocaleDateString()}</span>}
            <span>Stamps: <strong>{pp.done} / {pp.total}</strong></span>
          </div>
          <p style={{ margin: '14px 0 0', fontSize: 13, opacity: 0.85 }}>Welcome to Domes! Employee parking entrance is via the rear of the building — then walk the path to the back door.</p>
        </div>

        {canStamp && <div style={{ ...card, background: '#eef5fb', marginBottom: 14, fontSize: 14 }}><i className="ti ti-stamp" /> You&rsquo;re signing as <strong>{me?.full_name}</strong>. Tap <strong>Stamp</strong> once {owner.first_name || owner.full_name.split(' ')[0]} has completed a task with you.</div>}
        {error && <div style={{ ...card, background: '#fdecea', color: '#b71c1c', marginBottom: 14 }}>{error}</div>}

        {PASSPORT_PAGES.map(page => renderPage(page))}

        {ADDON_PASSPORTS.map(ap => {
          const on = activeAddons.has(ap.id)
          if (!on && !isAdmin) return null
          const tasks = addonTasks(ap)
          const n = tasks.filter(t => stampMap.has(t.id)).length
          const lm = getModule(ap.learnModule)
          const info = assignments.find(a => a.passport_id === ap.id)
          return (
            <div key={ap.id} style={{ marginTop: 26 }}>
              <div style={{ background: on ? ap.color : '#e9e3d8', color: on ? '#fff' : '#7a6a5c', borderRadius: 16, padding: '18px 20px', marginBottom: 14, boxShadow: on ? '0 4px 12px rgba(0,0,0,0.2)' : 'none', border: on ? 'none' : '2px dashed #c9bdae' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                  <div style={{ flex: 1, minWidth: 220 }}>
                    <div style={{ fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.8 }}>Add-on passport{on ? '' : ' · not active'}</div>
                    <h2 style={{ margin: '4px 0', fontFamily: 'Cooper Black, serif', fontSize: 24 }}>{ap.title}</h2>
                    <div style={{ fontSize: 13, opacity: 0.9 }}>{ap.journey}</div>
                    {on && <div style={{ fontSize: 13, marginTop: 6 }}>Stamps: <strong>{n} / {tasks.length}</strong>{info?.activated_by_name ? ` · activated by ${info.activated_by_name} on ${new Date(info.activated_at).toLocaleDateString()}` : ''}</div>}
                    {on && lm && <a href={`/learn/${lm.id}`} style={{ display: 'inline-block', marginTop: 8, fontSize: 13, color: '#fff', fontWeight: 700 }}>{passed.has(lm.id) ? '✓ ' : ''}Learn: {lm.title} ↗</a>}
                  </div>
                  {isAdmin && owner.id !== me?.id && (
                    <button disabled={busy} onClick={() => toggleAddon(ap.id, !on)} style={{ ...sbtn, background: on ? 'rgba(255,255,255,0.9)' : ap.color, color: on ? '#b71c1c' : '#fff' }}>
                      {on ? 'Deactivate' : `Activate for ${owner.first_name || owner.full_name.split(' ')[0]}`}
                    </button>
                  )}
                </div>
              </div>
              {on && ap.pages.map(page => renderPage(page))}
              {on && ap.note && <div style={{ ...card, marginBottom: 16, fontSize: 14, fontWeight: 700, color: ap.color, textAlign: 'center' }}>{ap.note}</div>}
            </div>
          )
        })}

        <div style={{ ...card, marginBottom: 16 }}>
          <h2 style={{ marginTop: 0, color: '#543c2d', fontSize: 19, textTransform: 'uppercase' }}>Resources</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 12 }}>
            {RESOURCES.map(r => (
              <div key={r.role} style={{ fontSize: 14, lineHeight: 1.5 }}>
                <div style={{ fontSize: 11, color: '#999', textTransform: 'uppercase', letterSpacing: 1 }}>{r.role}</div>
                <div style={{ fontWeight: 700 }}>{r.name}</div>
                {r.email && <div><a href={`mailto:${r.email}`} style={{ color: '#387dac' }}>{r.email}</a></div>}
                <div>{r.phone}</div>
              </div>
            ))}
          </div>
        </div>
        <p style={{ textAlign: 'center', fontSize: 11, color: '#999' }}>{PASSPORT_VERSION}</p>
      </div>
    </MoodWrapper>
  )
}

function StampMark({ color, date, by, auto, onRemove }: { color: string; date: string | null; by: string | null; auto?: boolean; onRemove?: () => void }) {
  const initials = (by || '').split(' ').map(w => w[0]).join('').slice(0, 3).toUpperCase()
  return (
    <div onClick={onRemove} title={onRemove ? 'Remove stamp' : auto ? 'Passed in the Learning Zone' : `Stamped by ${by}`} style={{ width: 70, height: 70, borderRadius: '50%', border: `3px double ${color}`, color, flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `rotate(${-14 + ((initials.charCodeAt(0) || 0) % 20)}deg)`, cursor: onRemove ? 'pointer' : 'default', fontFamily: 'Cooper Black, serif', lineHeight: 1.05, background: 'rgba(255,255,255,0.6)' }}>
      <i className={`ti ${auto ? 'ti-school' : 'ti-plane-arrival'}`} style={{ fontSize: 16 }} />
      <span style={{ fontSize: 10 }}>{date ? new Date(date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : 'PASSED'}</span>
      <span style={{ fontSize: 9, letterSpacing: 1 }}>{auto ? 'QUIZ' : initials}</span>
    </div>
  )
}

const card: React.CSSProperties = { background: 'rgba(255,255,255,0.96)', borderRadius: 16, padding: 18, boxShadow: '0 2px 10px rgba(0,0,0,0.08)' }
const pill: React.CSSProperties = { background: 'rgba(255,255,255,0.92)', border: '1px solid rgba(0,0,0,0.12)', padding: '8px 16px', borderRadius: 20, fontSize: 13, color: '#333', textDecoration: 'none', boxShadow: '0 2px 6px rgba(0,0,0,0.1)', display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'Cooper Light, system-ui, sans-serif' }
const sbtn: React.CSSProperties = { color: '#fff', border: 'none', borderRadius: 18, padding: '7px 14px', fontSize: 13, fontWeight: 700, cursor: 'pointer', flexShrink: 0 }
