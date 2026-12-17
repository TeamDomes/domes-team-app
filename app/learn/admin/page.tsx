'use client'

import { Fragment, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import MoodWrapper from '@/components/MoodWrapper'
import { TRACKS, ALL_MODULES, moduleStatus, canSeeModule, visibleModules, type ProgressRow } from '@/lib/learning'
import { ADDON_PASSPORTS, addonTasks } from '@/lib/learning/passport'
import { HANDBOOK_MODULES } from '@/lib/learning/handbook'
import { loadMe, passedSet, passportCount, isTrainer, type Me, type Stamp, type Ack, type Assignment } from '@/lib/learning/data'

// Supabase caps responses at 1,000 rows — page through everything.
async function fetchAll<T>(table: string): Promise<T[]> {
  const out: T[] = []
  for (let from = 0; ; from += 1000) {
    const { data, error } = await supabase.from(table).select('*').range(from, from + 999)
    if (error) throw new Error(`${table}: ${error.message}`)
    out.push(...((data || []) as T[]))
    if (!data || data.length < 1000) return out
  }
}

const ACK_DOCS = ALL_MODULES.filter(m => m.acknowledgment).map(m => ({ docId: m.acknowledgment!.docId, label: m.acknowledgment!.title.replace(' Acknowledgment', '') }))

export default function LearningAdmin() {
  const router = useRouter()
  const [team, setTeam] = useState<Me[]>([])
  const [progress, setProgress] = useState<ProgressRow[]>([])
  const [stamps, setStamps] = useState<Stamp[]>([])
  const [acks, setAcks] = useState<Ack[]>([])
  const [assigns, setAssigns] = useState<Assignment[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [open, setOpen] = useState<string | null>(null)

  useEffect(() => {
    ;(async () => {
      const me = await loadMe()
      if (!me) { router.push('/login'); return }
      if (!isTrainer(me.role)) { router.push('/learn'); return }
      try {
        const [t, p, s, a, pa] = await Promise.all([
          fetchAll<Me>('team'), fetchAll<ProgressRow>('learning_progress'), fetchAll<Stamp>('passport_stamps'), fetchAll<Ack>('learning_acknowledgments'), fetchAll<Assignment>('passport_assignments'),
        ])
        setAssigns(pa)
        setTeam(t.filter(x => x.is_active !== false).sort((x, y) => x.full_name.localeCompare(y.full_name)))
        setProgress(p); setStamps(s); setAcks(a)
      } catch (e: any) { setError(e.message) }
      setLoading(false)
    })()
  }, [router])

  if (loading) return <MoodWrapper><p style={{ textAlign: 'center', paddingTop: 120, color: '#3a7b3c', fontSize: 18 }}>Loading team progress...</p></MoodWrapper>

  return (
    <MoodWrapper>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css" />
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '20px 16px 60px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
          <a href="/learn" style={pill}>{'←'} Learning Zone</a>
          <a href="/dashboard" style={pill}>Dashboard</a>
        </div>
        <div style={{ ...card, marginBottom: 16 }}>
          <h1 style={{ margin: 0, color: '#543c2d', fontSize: 28 }}>Team Training Progress</h1>
          <p style={{ margin: '4px 0 0', color: '#7a6a5c', fontSize: 14 }}>Modules passed per track, passport stamps, and signed acknowledgments. Click a name for module-by-module detail; open their passport to stamp tasks.</p>
        </div>
        {error && <div style={{ ...card, background: '#fdecea', color: '#b71c1c', marginBottom: 16 }}>{error} — has learning-zone.sql been run in Supabase?</div>}

        <div style={{ ...card, padding: 0, overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr style={{ background: '#f7f2ea', textAlign: 'left' }}>
                <th style={th}>Name</th>
                {TRACKS.map(t => <th key={t.id} style={{ ...th, color: t.color }}>{t.title}</th>)}
                <th style={th}>Passport</th>
                <th style={th}>Add-on passports</th>
                <th style={th}>Signed</th>
                <th style={th}>Refresh due</th>
              </tr>
            </thead>
            <tbody>
              {team.map(person => {
                const mine = progress.filter(p => p.team_member_id === person.id)
                const byId = new Map(mine.map(r => [r.module_id, r]))
                const passed = passedSet(mine)
                const myAcks = acks.filter(a => a.team_member_id === person.id)
                const pp = passportCount(stamps.filter(s => s.team_member_id === person.id), passed, myAcks)
                const due = ALL_MODULES.filter(m => moduleStatus(m, byId.get(m.id)) === 'refresh')
                const isOpen = open === person.id
                const myActive = new Set(assigns.filter(x => x.team_member_id === person.id).map(x => x.passport_id))
                const myStamped = new Set(stamps.filter(s => s.team_member_id === person.id).map(s => s.task_id))
                return (
                  <Fragment key={person.id}>
                    <tr style={{ borderTop: '1px solid #f0e9df', cursor: 'pointer', background: isOpen ? '#fbf8f2' : undefined }} onClick={() => setOpen(isOpen ? null : person.id)}>
                      <td style={td}>
                        <strong>{person.full_name}</strong>
                        <div style={{ fontSize: 12, color: '#999' }}>{person.role}{person.hire_date ? ` · started ${new Date(person.hire_date + 'T12:00:00').toLocaleDateString()}` : ''}</div>
                      </td>
                      {TRACKS.map(t => {
                        const mods = t.modules.filter(m => canSeeModule(m, person.role, myActive))
                        if (mods.length === 0) return <td key={t.id} style={{ ...td, color: '#ccc' }}>—</td>
                        const n = mods.filter(m => passed.has(m.id)).length
                        return <td key={t.id} style={td}><Mini n={n} total={mods.length} color={t.color} /></td>
                      })}
                      <td style={td}><a href={`/learn/passport?member=${person.id}`} onClick={e => e.stopPropagation()} style={{ color: '#387dac', fontWeight: 700 }}>{pp.done}/{pp.total}</a></td>
                      <td style={td}>
                        {ADDON_PASSPORTS.filter(ap => myActive.has(ap.id)).map(ap => {
                          const tasks = addonTasks(ap)
                          const n = tasks.filter(x => myStamped.has(x.id)).length
                          return <div key={ap.id} style={{ fontSize: 12, color: ap.color, fontWeight: 700 }}>{ap.title.replace(' Training Passport', '')}: {n}/{tasks.length}</div>
                        })}
                        {myActive.size === 0 && <span style={{ fontSize: 12, color: '#ccc' }}>—</span>}
                      </td>
                      <td style={td}>
                        {ACK_DOCS.map(d => {
                          const ok = myAcks.some(a => a.doc_id === d.docId)
                          return <div key={d.docId} style={{ fontSize: 12, color: ok ? '#3a7b3c' : '#bbb' }}>{ok ? '✓' : '○'} {d.label}</div>
                        })}
                      </td>
                      <td style={{ ...td, color: due.length ? '#f37029' : '#bbb', fontSize: 12 }}>{due.length ? due.map(m => m.title).join(', ') : '—'}</td>
                    </tr>
                    {isOpen && (
                      <tr>
                        <td colSpan={TRACKS.length + 5} style={{ padding: '6px 16px 16px', background: '#fbf8f2' }}>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 4 }}>
                            {visibleModules(person.role, myActive).map(m => {
                              const r = byId.get(m.id)
                              const st = moduleStatus(m, r)
                              const color = st === 'passed' ? '#3a7b3c' : st === 'refresh' ? '#f37029' : st === 'started' ? '#a07800' : '#bbb'
                              return (
                                <div key={m.id} style={{ fontSize: 13, color, display: 'flex', justifyContent: 'space-between', gap: 8, borderBottom: '1px dotted #eee', padding: '3px 0' }}>
                                  <span>{st === 'passed' ? '✓' : st === 'new' ? '○' : '!'} {m.title}</span>
                                  <span>{r ? `${r.best_score}% · ${r.attempts} ${r.attempts === 1 ? 'try' : 'tries'}` : ''}</span>
                                </div>
                              )
                            })}
                          </div>
                          {HANDBOOK_MODULES.every(m => passed.has(m.id)) && <p style={{ margin: '10px 0 0', fontSize: 13, color: '#387dac' }}>Employee Handbook complete — Passport &ldquo;Employee Handbook Review&rdquo; stamped automatically.</p>}
                        </td>
                      </tr>
                    )}
                  </Fragment>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </MoodWrapper>
  )
}

function Mini({ n, total, color }: { n: number; total: number; color: string }) {
  return (
    <div style={{ minWidth: 90 }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: n === total ? color : '#555' }}>{n}/{total}{n === total ? ' ✓' : ''}</div>
      <div style={{ height: 5, background: '#eee6da', borderRadius: 3, overflow: 'hidden', marginTop: 3 }}>
        <div style={{ width: `${total ? (n / total) * 100 : 0}%`, height: '100%', background: color }} />
      </div>
    </div>
  )
}

const card: React.CSSProperties = { background: 'rgba(255,255,255,0.96)', borderRadius: 16, padding: 20, boxShadow: '0 2px 10px rgba(0,0,0,0.08)' }
const pill: React.CSSProperties = { background: 'rgba(255,255,255,0.92)', border: '1px solid rgba(0,0,0,0.12)', padding: '8px 16px', borderRadius: 20, fontSize: 13, color: '#333', textDecoration: 'none', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }
const th: React.CSSProperties = { padding: '12px 14px', fontSize: 13, whiteSpace: 'nowrap' }
const td: React.CSSProperties = { padding: '10px 14px', verticalAlign: 'top' }
