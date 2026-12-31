'use client'

import { useCallback, useEffect, useState, type CSSProperties } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import MoodWrapper from '@/components/MoodWrapper'
import MeetingEditor from '@/components/MeetingEditor'
import { loadMe } from '@/lib/learning/data'
import { localDate, prettyDate } from '@/lib/shiftNotes'
import { loadMeetings, startMeeting, type Meeting } from '@/lib/meetings'

const card: CSSProperties = { background: '#fff', borderRadius: 14, padding: '18px 20px', marginBottom: 14, boxShadow: '0 2px 8px rgba(0,0,0,0.1)', color: '#3d3229' }
const pill: CSSProperties = { background: 'rgba(255,255,255,0.92)', border: '1px solid rgba(0,0,0,0.12)', padding: '8px 16px', borderRadius: 20, fontSize: 13, color: '#333', textDecoration: 'none', boxShadow: '0 2px 6px rgba(0,0,0,0.1)', display: 'inline-block' }
const greenBtn: CSSProperties = { background: '#3a7b3c', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 20px', fontSize: 15, fontFamily: 'Cooper Black, serif', cursor: 'pointer', textDecoration: 'none', display: 'inline-block' }

export default function MeetingsPage() {
  const router = useRouter()
  const [state, setState] = useState<'loading' | 'no' | 'password' | 'ok'>('loading')
  const [team, setTeam] = useState<{ full_name: string; role: string }[]>([])
  const [meetings, setMeetings] = useState<Meeting[]>([])
  const [openId, setOpenId] = useState<string | null>(null)
  const [date, setDate] = useState(localDate())
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const refresh = useCallback(async () => {
    try { setMeetings(await loadMeetings()); setError('') } catch (e: any) { setError(`Could not load meetings: ${e.message}`) }
  }, [])

  useEffect(() => {
    async function load() {
      const me = await loadMe()
      if (!me) { router.push('/login'); return }
      const { data: invited, error: e } = await supabase.rpc('in_agm_meeting')
      if (e) setError(e.message)
      if (invited !== true) { setState('no'); return }
      const { data: starter } = await supabase.rpc('uses_starter_password')
      if (starter === true) { setState('password'); return }
      const { data } = await supabase.from('team').select('full_name, role, is_active').order('full_name')
      setTeam((data || []).filter((t: any) => t.is_active !== false) as any)
      await refresh()
      setState('ok')
    }
    load()
  }, [router, refresh])

  if (state === 'loading') return <MoodWrapper><p style={{ textAlign: 'center', paddingTop: 120, color: 'var(--theme-text)', fontSize: 18 }}>Loading meetings...</p></MoodWrapper>
  if (state === 'no') return <MoodWrapper><div style={{ maxWidth: 500, margin: '0 auto', padding: '80px 20px' }}><div style={card}>{error ? `Could not check access: ${error}. ` : 'This meeting is only for the people in it. '}<a href="/dashboard" style={{ color: '#2e6330' }}>Back to the dashboard</a></div></div></MoodWrapper>
  if (state === 'password') return (
    <MoodWrapper><div style={{ maxWidth: 520, margin: '0 auto', padding: '80px 20px' }}><div style={card}>
      <h1 style={{ margin: '0 0 8px', fontSize: 24, color: '#543c2d' }}>Choose your own password first</h1>
      <p style={{ margin: '0 0 16px', lineHeight: 1.5 }}>These notes include private staff conversations, and you&rsquo;re still using the starter password everyone was given.</p>
      <a href="/reset-password?next=/meetings" style={greenBtn}>Change my password</a>
    </div></div></MoodWrapper>
  )

  const open = meetings.find(m => m.id === openId)
  if (open) {
    const prev = meetings.find(m => m.id !== open.id && m.finished_at && m.meeting_date < open.meeting_date) || null
    return (
      <MoodWrapper>
        <MeetingEditor
          key={`${open.id}-${open.finished_at}`}
          meeting={open} prev={prev}
          admins={team.filter(t => t.role === 'Admin').map(t => t.full_name)} team={team.map(t => t.full_name)}
          onBack={() => setOpenId(null)} onChanged={refresh}
        />
      </MoodWrapper>
    )
  }

  const unfinished = meetings.find(m => !m.finished_at)

  async function start() {
    setBusy(true); setError('')
    try {
      const prev = meetings.find(m => m.finished_at && m.meeting_date < date) || null
      const id = await startMeeting(date, prev)
      await refresh(); setOpenId(id); window.scrollTo(0, 0)
    } catch (e: any) { setError(`Could not start the meeting: ${e.message}`) }
    setBusy(false)
  }

  return (
    <MoodWrapper>
      <div style={{ maxWidth: 700, margin: '0 auto', padding: 20 }}>
        <div style={{ textAlign: 'right', marginBottom: 10 }}><a href="/dashboard" style={pill}>{'←'} Dashboard</a></div>
        <h1 style={{ margin: '0 0 14px', fontSize: 30, color: '#f37029' }}>AGM Meetings</h1>
        {error && <div role="alert" style={{ ...card, background: '#fdecea', color: '#b71c1c' }}>{error}</div>}
        <div style={{ ...card, background: '#f4e6b4' }}>
          {unfinished ? <>
            <p style={{ margin: '0 0 12px', fontSize: 16 }}>The <strong>{prettyDate(unfinished.meeting_date)}</strong> meeting is open.</p>
            <button onClick={() => setOpenId(unfinished.id)} style={greenBtn}>Open it</button>
          </> : <>
            <p style={{ margin: '0 0 12px', fontSize: 15, lineHeight: 1.5 }}>Start it a day early if you like. It fills in from the shift notes, and everyone can add their part before you meet.</p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
              <label style={{ fontSize: 14 }}>Meeting date <input type="date" value={date} onChange={e => setDate(e.target.value)} style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid #c9bdae', fontSize: 16, fontFamily: 'inherit', background: '#fff', color: '#2b2118' }} /></label>
              <button disabled={busy || !date} onClick={start} style={{ ...greenBtn, opacity: busy ? 0.6 : 1 }}>{busy ? 'Setting up...' : 'Start this week’s meeting'}</button>
            </div>
          </>}
        </div>
        {meetings.filter(m => m.finished_at).map(m => (
          <button key={m.id} onClick={() => setOpenId(m.id)} style={{ ...card, width: '100%', border: 'none', textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit' }}>
            <span style={{ display: 'block', fontFamily: 'Cooper Black, serif', fontSize: 17, color: '#543c2d' }}>{prettyDate(m.meeting_date)}</span>
            <span style={{ fontSize: 14, color: '#6b5a49' }}>Focus: {m.data.focus.focus}</span>
          </button>
        ))}
      </div>
    </MoodWrapper>
  )
}
