'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import MoodWrapper from '@/components/MoodWrapper'
import { visibleTracks, moduleStatus, refreshDueDate, PASS_PERCENT, type ProgressRow } from '@/lib/learning'
import { HANDBOOK_PDF } from '@/lib/learning/handbook'
import { supabase } from '@/lib/supabase'
import { POINTS } from '@/lib/points'
import { loadLearnPoints, levelFor, badgesFor, LEVELS, type LearnPointRow } from '@/lib/learning/rewards'
import { activeSet } from '@/lib/learning/data'
import { PASSPORT_PAGES } from '@/lib/learning/passport'
import { loadMe, loadLearnerData, passedSet, passportCount, isTrainer, type Me, type Ack, type Stamp } from '@/lib/learning/data'

const card: React.CSSProperties = { background: 'rgba(255,255,255,0.95)', borderRadius: 16, padding: 20, boxShadow: '0 2px 10px rgba(0,0,0,0.08)' }

export default function LearningZone() {
  const router = useRouter()
  const [me, setMe] = useState<Me | null>(null)
  const [progress, setProgress] = useState<ProgressRow[]>([])
  const [stamps, setStamps] = useState<Stamp[]>([])
  const [acks, setAcks] = useState<Ack[]>([])
  const [active, setActive] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [lp, setLp] = useState<LearnPointRow[]>([])
  const [names, setNames] = useState<Record<string, string>>({})

  useEffect(() => {
    ;(async () => {
      const m = await loadMe()
      if (!m) { router.push('/login'); return }
      setMe(m)
      try {
        const d = await loadLearnerData(m.id)
        setProgress(d.progress); setStamps(d.stamps); setAcks(d.acks); setActive(activeSet(d.assignments))
        const [pts, team] = await Promise.all([loadLearnPoints(), supabase.from('team').select('id, full_name, first_name, is_active')])
        setLp(pts)
        const n: Record<string, string> = {}
        for (const t of (team.data || []) as any[]) if (t.is_active !== false) n[t.id] = t.first_name || t.full_name
        setNames(n)
      } catch (e: any) { setError(e.message) }
      setLoading(false)
    })()
  }, [router])

  if (loading) return <MoodWrapper><p style={{ textAlign: 'center', paddingTop: 120, color: '#3a7b3c', fontSize: 18 }}>Loading the Learning Zone...</p></MoodWrapper>

  const byId = new Map(progress.map(r => [r.module_id, r]))
  const passed = passedSet(progress)
  const pp = passportCount(stamps, passed, acks)
  const tracks = visibleTracks(me?.role, active)
  const allModules = tracks.flatMap(t => t.modules)
  const refreshDue = allModules.filter(m => moduleStatus(m, byId.get(m.id)) === 'refresh')
  const nextUp = allModules.find(m => moduleStatus(m, byId.get(m.id)) !== 'passed')
  // Onboarding order: Passport Systems + Regulatory first (the handbook items there come later), then the Handbook, then Cannabis modules.
  const stamped = new Set(stamps.map(s => s.task_id))
  const firstSteps = PASSPORT_PAGES.filter(p => p.id === 'systems' || p.id === 'regulatory').flatMap(p => p.tasks).filter(t => !t.autoModules?.length && t.id !== 'reg-handbook-gna')
  const firstStepsLeft = firstSteps.filter(t => !stamped.has(t.id)).length
  const myPts = lp.filter(p => p.team_member_id === me?.id)
  const myTotal = myPts.reduce((a, p) => a + p.points, 0)
  const lvl = levelFor(myTotal)
  const badges = badgesFor(passed, progress, myPts)
  const totals = new Map<string, number>()
  for (const p of lp) if (names[p.team_member_id]) totals.set(p.team_member_id, (totals.get(p.team_member_id) || 0) + p.points)
  const board = [...totals.entries()].sort((a, b) => b[1] - a[1])
  const myRank = board.findIndex(([id]) => id === me?.id) + 1

  return (
    <MoodWrapper>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css" />
      <div style={{ maxWidth: 960, margin: '0 auto', padding: '20px 16px 60px' }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginBottom: 12 }}>
          {isTrainer(me?.role) && <a href="/learn/admin" style={pill}><i className="ti ti-users" /> Team Progress</a>}
          <a href="/dashboard" style={pill}>{'←'} Dashboard</a>
        </div>

        <div style={{ ...card, background: 'linear-gradient(135deg, #543c2d 0%, #3a7b3c 100%)', color: '#fff', marginBottom: 18 }}>
          <p style={{ margin: 0, fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.8 }}>Domes Dispensary</p>
          <h1 style={{ margin: '4px 0 6px', fontSize: 32, fontFamily: 'Cooper Black, serif' }}>Learning Zone</h1>
          <p style={{ margin: 0, fontSize: 15, opacity: 0.9 }}>Onboarding, the Employee Handbook, cannabis training, and ongoing on-the-job learning — all in one place. Pass each quiz with {PASS_PERCENT}% to earn it.</p>
          {firstStepsLeft > 0 ? (
            <div style={{ marginTop: 16 }}>
              <button onClick={() => router.push('/learn/passport')} style={{ background: '#ffcb1f', color: '#543c2d', border: 'none', borderRadius: 24, padding: '10px 20px', fontSize: 15, fontWeight: 700, cursor: 'pointer', fontFamily: 'Cooper Black, serif' }}>
                Start here: Passport — Onboarding Systems &amp; Regulatory {'→'}
              </button>
              <p style={{ margin: '8px 0 0', fontSize: 13, opacity: 0.85 }}>{firstStepsLeft} of {firstSteps.length} first-day tasks still need a trainer&rsquo;s stamp. The Employee Handbook comes next, then the Cannabis modules.</p>
            </div>
          ) : nextUp && (
            <button onClick={() => router.push(`/learn/${nextUp.id}`)} style={{ marginTop: 16, background: '#ffcb1f', color: '#543c2d', border: 'none', borderRadius: 24, padding: '10px 20px', fontSize: 15, fontWeight: 700, cursor: 'pointer', fontFamily: 'Cooper Black, serif' }}>
              {byId.size === 0 ? 'Next' : 'Continue'}: {nextUp.title} {'→'}
            </button>
          )}
        </div>

        {error && <div style={{ ...card, background: '#fdecea', color: '#b71c1c', marginBottom: 16 }}>{error} — has the Learning Zone SQL been run in Supabase?</div>}

        {refreshDue.length > 0 && (
          <div style={{ ...card, border: '2px solid #f37029', marginBottom: 16 }}>
            <strong style={{ color: '#f37029' }}><i className="ti ti-refresh" /> Refresher due:</strong>{' '}
            {refreshDue.map((m, i) => <span key={m.id}>{i > 0 && ', '}<a href={`/learn/${m.id}`} style={{ color: '#543c2d' }}>{m.title}</a></span>)}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16, marginBottom: 18 }}>
          <div style={card}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ width: 58, height: 58, borderRadius: '50%', background: '#3a7b3c', color: '#ffcb1f', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <i className={`ti ${lvl.icon}`} style={{ fontSize: 30 }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: '#999' }}>Level {LEVELS.findIndex(l => l.name === lvl.name) + 1}</div>
                <div style={{ fontFamily: 'Cooper Black, serif', fontSize: 24, color: '#2b2118' }}>{lvl.name}</div>
                <div style={{ fontSize: 13, color: '#7a6a5c' }}><strong style={{ color: '#a07800' }}>{myTotal.toLocaleString()}</strong> learning points{lvl.next ? ` · ${(lvl.next.min - myTotal).toLocaleString()} to ${lvl.next.name}` : ' · top level!'}</div>
              </div>
            </div>
            <div style={{ height: 8, background: '#eee6da', borderRadius: 4, overflow: 'hidden', marginTop: 12 }}>
              <div style={{ width: `${lvl.pct}%`, height: '100%', background: '#ffcb1f' }} />
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 14 }}>
              {badges.map(b => (
                <div key={b.id} title={`${b.name}: ${b.desc}`} style={{ width: 44, height: 44, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: b.earned ? b.color : '#f0ebe3', color: b.earned ? '#fff' : '#c9bdae', border: b.earned ? 'none' : '1px dashed #d8cfc2' }}>
                  <i className={`ti ${b.icon}`} style={{ fontSize: 22 }} />
                </div>
              ))}
            </div>
            <p style={{ margin: '10px 0 0', fontSize: 12, color: '#999' }}>Earn {POINTS.LEARN_MODULE_PASS} DomeZapp points per module, +{POINTS.LEARN_PERFECT} for 100%, +{POINTS.LEARN_TRACK_COMPLETE} for finishing a section. Hover a badge to see how to earn it.</p>
          </div>
          <div style={card}>
            <h3 style={{ margin: '0 0 10px', color: '#543c2d', fontSize: 18 }}><i className="ti ti-trophy" style={{ color: '#ffcb1f' }} /> Top Learners</h3>
            {board.length === 0 && <p style={{ fontSize: 14, color: '#999', margin: 0 }}>No one on the board yet. Be first!</p>}
            {board.slice(0, 5).map(([id, pts], i) => (
              <div key={id} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px dotted #eee', fontSize: 15, fontWeight: id === me?.id ? 700 : 400, color: id === me?.id ? '#3a7b3c' : '#3d3229' }}>
                <span><span style={{ fontFamily: 'Cooper Black, serif', color: ['#c8a84e', '#9e9e9e', '#b87333'][i] || '#bbb', marginRight: 8 }}>{i + 1}</span>{names[id]}</span>
                <span>{pts.toLocaleString()}</span>
              </div>
            ))}
            {myRank > 5 && <div style={{ fontSize: 14, color: '#3a7b3c', fontWeight: 700, marginTop: 8 }}>You: #{myRank} · {myTotal.toLocaleString()}</div>}
          </div>
        </div>

        <a href="/learn/passport" style={{ textDecoration: 'none' }}>
          <div style={{ ...card, display: 'flex', alignItems: 'center', gap: 18, marginBottom: 18, border: '2px dashed #c8a84e', background: '#fdf8ea' }}>
            <div style={{ width: 64, height: 64, borderRadius: '50%', border: '3px solid #387dac', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(-12deg)', color: '#387dac', flexShrink: 0 }}>
              <i className="ti ti-plane-departure" style={{ fontSize: 30 }} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={stepTag('#387dac')}>Step 1 · Start here</div>
              <h2 style={{ margin: 0, color: '#543c2d', fontSize: 22 }}>My Training Passport</h2>
              <p style={{ margin: '4px 0 8px', color: '#6b5a4c', fontSize: 14 }}>Your orientation journey. Trainers stamp each task as you complete it.</p>
              <Bar done={pp.done} total={pp.total} color="#387dac" />
            </div>
            <span style={{ fontFamily: 'Cooper Black, serif', color: '#387dac', fontSize: 22 }}>{pp.done}/{pp.total}</span>
          </div>
        </a>

        {tracks.map(track => {
          const done = track.modules.filter(m => passed.has(m.id)).length
          return (
            <div key={track.id} style={{ ...card, marginBottom: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
                <i className={`ti ${track.icon}`} style={{ fontSize: 28, color: track.color }} />
                <div style={{ flex: 1 }}>
                  <div style={stepTag(track.color)}>{STEP_LABEL[track.id]}</div>
                  <h2 style={{ margin: 0, color: '#2b2118', fontSize: 21 }}>{track.title}</h2>
                  <p style={{ margin: 0, color: '#7a6a5c', fontSize: 13 }}>{track.tagline}</p>
                </div>
                <span style={{ fontFamily: 'Cooper Black, serif', color: track.color, fontSize: 18 }}>{done}/{track.modules.length}</span>
              </div>
              <Bar done={done} total={track.modules.length} color={track.color} />
              {track.id === 'handbook' && firstStepsLeft > 0 && <p style={{ margin: '8px 0 0', fontSize: 13, color: '#a07800' }}>Start after your Passport&rsquo;s Onboarding Systems &amp; Regulatory pages are stamped.</p>}
              {track.id === 'handbook' && <p style={{ margin: '8px 0 0', fontSize: 13 }}><a href={HANDBOOK_PDF} target="_blank" rel="noreferrer" style={{ color: '#387dac', fontWeight: 700 }}>Read the full official Employee Handbook (PDF) ↗</a></p>}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 10, marginTop: 14 }}>
                {track.modules.map((m, i) => {
                  const row = byId.get(m.id)
                  const st = moduleStatus(m, row)
                  const due = refreshDueDate(m, row)
                  const badge = st === 'passed' ? { t: `✓ ${row?.best_score}%`, bg: '#e6f2e6', c: '#3a7b3c' }
                    : st === 'refresh' ? { t: 'Refresh due', bg: '#fff0e6', c: '#f37029' }
                    : st === 'started' ? { t: 'Try again', bg: '#fff7e0', c: '#a07800' }
                    : { t: `${m.minutes} min · +${POINTS.LEARN_MODULE_PASS} pts`, bg: '#f2eee8', c: '#7a6a5c' }
                  return (
                    <a key={m.id} href={`/learn/${m.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                      <div style={{ border: '1px solid #ece4d8', borderRadius: 12, padding: '12px 14px', height: '100%', boxSizing: 'border-box', background: st === 'passed' ? '#fbfdfb' : '#fff', display: 'flex', gap: 10 }}>
                        <span style={{ fontFamily: 'Cooper Black, serif', color: track.color, fontSize: 15, minWidth: 18 }}>{i + 1}</span>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 700, color: '#2b2118', fontSize: 15, lineHeight: 1.3 }}>{m.title}</div>
                          {m.audience && <div style={{ fontSize: 11, color: '#7b5ea7', fontWeight: 700, marginTop: 2 }}>{m.audience}</div>}
                          <div style={{ marginTop: 6, display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                            <span style={{ background: badge.bg, color: badge.c, borderRadius: 10, padding: '2px 8px', fontSize: 12, fontWeight: 700 }}>{badge.t}</span>
                            {m.refreshMonths && <span style={{ fontSize: 11, color: '#999' }}>{due && st === 'passed' ? `refresh by ${due.toLocaleDateString()}` : 'yearly refresher'}</span>}
                          </div>
                        </div>
                      </div>
                    </a>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </MoodWrapper>
  )
}

const STEP_LABEL: Record<string, string> = { handbook: 'Step 2', training: 'Step 3', onthejob: 'Step 4 · Ongoing', leads: 'Add-on · unlocked by an Admin' }
const stepTag = (color: string): React.CSSProperties => ({ display: 'inline-block', fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', color, marginBottom: 2 })

const pill: React.CSSProperties = {
  background: 'rgba(255,255,255,0.92)', border: '1px solid rgba(0,0,0,0.12)', padding: '8px 16px', borderRadius: 20, fontSize: 13,
  color: '#333', textDecoration: 'none', boxShadow: '0 2px 6px rgba(0,0,0,0.1)', display: 'inline-flex', alignItems: 'center', gap: 6,
}

function Bar({ done, total, color }: { done: number; total: number; color: string }) {
  const pct = total ? Math.round((done / total) * 100) : 0
  return (
    <div style={{ height: 8, background: '#eee6da', borderRadius: 4, overflow: 'hidden' }}>
      <div style={{ width: `${pct}%`, height: '100%', background: color, transition: 'width 0.4s' }} />
    </div>
  )
}
