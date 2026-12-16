'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import MoodWrapper from '@/components/MoodWrapper'
import { TRACKS, moduleStatus, refreshDueDate, PASS_PERCENT, type ProgressRow } from '@/lib/learning'
import { HANDBOOK_PDF } from '@/lib/learning/handbook'
import { loadMe, loadLearnerData, passedSet, passportCount, isTrainer, type Me, type Ack, type Stamp } from '@/lib/learning/data'

const card: React.CSSProperties = { background: 'rgba(255,255,255,0.95)', borderRadius: 16, padding: 20, boxShadow: '0 2px 10px rgba(0,0,0,0.08)' }

export default function LearningZone() {
  const router = useRouter()
  const [me, setMe] = useState<Me | null>(null)
  const [progress, setProgress] = useState<ProgressRow[]>([])
  const [stamps, setStamps] = useState<Stamp[]>([])
  const [acks, setAcks] = useState<Ack[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    ;(async () => {
      const m = await loadMe()
      if (!m) { router.push('/login'); return }
      setMe(m)
      try {
        const d = await loadLearnerData(m.id)
        setProgress(d.progress); setStamps(d.stamps); setAcks(d.acks)
      } catch (e: any) { setError(e.message) }
      setLoading(false)
    })()
  }, [router])

  if (loading) return <MoodWrapper><p style={{ textAlign: 'center', paddingTop: 120, color: '#3a7b3c', fontSize: 18 }}>Loading the Learning Zone...</p></MoodWrapper>

  const byId = new Map(progress.map(r => [r.module_id, r]))
  const passed = passedSet(progress)
  const pp = passportCount(stamps, passed, acks)
  const allModules = TRACKS.flatMap(t => t.modules)
  const refreshDue = allModules.filter(m => moduleStatus(m, byId.get(m.id)) === 'refresh')
  const nextUp = allModules.find(m => moduleStatus(m, byId.get(m.id)) !== 'passed')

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
          {nextUp && (
            <button onClick={() => router.push(`/learn/${nextUp.id}`)} style={{ marginTop: 16, background: '#ffcb1f', color: '#543c2d', border: 'none', borderRadius: 24, padding: '10px 20px', fontSize: 15, fontWeight: 700, cursor: 'pointer', fontFamily: 'Cooper Black, serif' }}>
              {byId.size === 0 ? 'Start here' : 'Continue'}: {nextUp.title} {'→'}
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

        <a href="/learn/passport" style={{ textDecoration: 'none' }}>
          <div style={{ ...card, display: 'flex', alignItems: 'center', gap: 18, marginBottom: 18, border: '2px dashed #c8a84e', background: '#fdf8ea' }}>
            <div style={{ width: 64, height: 64, borderRadius: '50%', border: '3px solid #387dac', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(-12deg)', color: '#387dac', flexShrink: 0 }}>
              <i className="ti ti-plane-departure" style={{ fontSize: 30 }} />
            </div>
            <div style={{ flex: 1 }}>
              <h2 style={{ margin: 0, color: '#543c2d', fontSize: 22 }}>My Training Passport</h2>
              <p style={{ margin: '4px 0 8px', color: '#6b5a4c', fontSize: 14 }}>Your orientation journey. Trainers stamp each task as you complete it.</p>
              <Bar done={pp.done} total={pp.total} color="#387dac" />
            </div>
            <span style={{ fontFamily: 'Cooper Black, serif', color: '#387dac', fontSize: 22 }}>{pp.done}/{pp.total}</span>
          </div>
        </a>

        {TRACKS.map(track => {
          const done = track.modules.filter(m => passed.has(m.id)).length
          return (
            <div key={track.id} style={{ ...card, marginBottom: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
                <i className={`ti ${track.icon}`} style={{ fontSize: 28, color: track.color }} />
                <div style={{ flex: 1 }}>
                  <h2 style={{ margin: 0, color: '#2b2118', fontSize: 21 }}>{track.title}</h2>
                  <p style={{ margin: 0, color: '#7a6a5c', fontSize: 13 }}>{track.tagline}</p>
                </div>
                <span style={{ fontFamily: 'Cooper Black, serif', color: track.color, fontSize: 18 }}>{done}/{track.modules.length}</span>
              </div>
              <Bar done={done} total={track.modules.length} color={track.color} />
              {track.id === 'handbook' && <p style={{ margin: '8px 0 0', fontSize: 13 }}><a href={HANDBOOK_PDF} target="_blank" rel="noreferrer" style={{ color: '#387dac', fontWeight: 700 }}>Read the full official Employee Handbook (PDF) ↗</a></p>}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 10, marginTop: 14 }}>
                {track.modules.map((m, i) => {
                  const row = byId.get(m.id)
                  const st = moduleStatus(m, row)
                  const due = refreshDueDate(m, row)
                  const badge = st === 'passed' ? { t: `✓ ${row?.best_score}%`, bg: '#e6f2e6', c: '#3a7b3c' }
                    : st === 'refresh' ? { t: 'Refresh due', bg: '#fff0e6', c: '#f37029' }
                    : st === 'started' ? { t: 'Try again', bg: '#fff7e0', c: '#a07800' }
                    : { t: `${m.minutes} min`, bg: '#f2eee8', c: '#7a6a5c' }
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
