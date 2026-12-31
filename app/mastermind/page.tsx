'use client'

import { useCallback, useEffect, useState, type CSSProperties } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import MoodWrapper from '@/components/MoodWrapper'
import MastermindView from '@/components/MastermindView'
import MastermindForm from '@/components/MastermindForm'
import { isTrainer, loadMe, type Me } from '@/lib/learning/data'
import { localDate, prettyDate } from '@/lib/shiftNotes'
import { loadAcks, loadMasterminds, type Mastermind, type MastermindAck } from '@/lib/mastermind'

const card: CSSProperties = { background: '#fff', borderRadius: 14, padding: '16px 20px', marginBottom: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.1)', color: '#3d3229' }
const pill: CSSProperties = { background: 'rgba(255,255,255,0.92)', border: '1px solid rgba(0,0,0,0.12)', padding: '8px 16px', borderRadius: 20, fontSize: 13, color: '#333', textDecoration: 'none', boxShadow: '0 2px 6px rgba(0,0,0,0.1)', display: 'inline-block', cursor: 'pointer', fontFamily: 'inherit' }

export default function MastermindPage() {
  const router = useRouter()
  const [me, setMe] = useState<Me | null>(null)
  const [team, setTeam] = useState<{ full_name: string; role: string }[]>([])
  const [all, setAll] = useState<Mastermind[]>([])
  const [openId, setOpenId] = useState<string | null>(null)
  const [acks, setAcks] = useState<MastermindAck[]>([])
  const [editing, setEditing] = useState<Mastermind | 'new' | null>(null)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const refresh = useCallback(async (select?: string) => {
    try {
      const list = await loadMasterminds()
      setAll(list); setError('')
      // Today's most recent shift, else the latest one that isn't in the future
      setOpenId(select || (list.find(m => m.mm_date <= localDate()) || list[0])?.id || null)
    } catch (e: any) { setError(`Could not load the Mastermind: ${e.message}`) }
  }, [])

  useEffect(() => {
    async function load() {
      const m = await loadMe()
      if (!m) { router.push('/login'); return }
      setMe(m)
      if (isTrainer(m.role)) {
        const { data } = await supabase.from('team').select('full_name, role, is_active').order('full_name')
        setTeam((data || []).filter((t: any) => t.is_active !== false) as any)
      }
      await refresh()
      setLoading(false)
    }
    load()
  }, [router, refresh])

  useEffect(() => {
    let current = true
    setAcks([])
    if (openId) loadAcks(openId).then(a => { if (current) setAcks(a) }).catch(e => setError(`Could not load who’s seen it: ${e.message}`))
    return () => { current = false }
  }, [openId])

  if (loading) return <MoodWrapper><p style={{ textAlign: 'center', paddingTop: 120, color: 'var(--theme-text)', fontSize: 18 }}>Loading the Mastermind...</p></MoodWrapper>

  const canEdit = isTrainer(me?.role)
  if (editing) return (
    <MoodWrapper>
      <MastermindForm
        mine={me!.full_name} existing={editing === 'new' ? null : editing} all={all}
        team={team.map(t => t.full_name)} leads={team.filter(t => isTrainer(t.role)).map(t => t.full_name)}
        onCancel={() => setEditing(null)}
        onSaved={async id => { setEditing(null); await refresh(id); window.scrollTo(0, 0) }}
      />
    </MoodWrapper>
  )

  const m = all.find(x => x.id === openId)
  const gotIt = acks.some(a => a.team_member_id === me!.id)

  async function ack() {
    setBusy(true)
    const { error: e } = await supabase.rpc('ack_mastermind', { p_id: m!.id })
    if (e) setError(`That didn’t save: ${e.message}`)
    else setAcks(await loadAcks(m!.id).catch(() => acks))
    setBusy(false)
  }

  return (
    <MoodWrapper>
      <div className="mm-page" style={{ maxWidth: 720, margin: '0 auto', padding: 20 }}>
        <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
          <a href="/dashboard" style={pill}>{'←'} Dashboard</a>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {m && canEdit && <button onClick={() => window.print()} style={pill}>Print for the board</button>}
            {m && canEdit && <button onClick={() => { setEditing(m); window.scrollTo(0, 0) }} style={pill}>Edit</button>}
            {canEdit && <button onClick={() => { setEditing('new'); window.scrollTo(0, 0) }} style={{ ...pill, background: '#3a7b3c', color: '#fff' }}>+ New Mastermind</button>}
          </div>
        </div>
        {error && <div role="alert" className="no-print" style={{ ...card, background: '#fdecea', color: '#b71c1c' }}>{error}</div>}
        {!m && !error && <div style={{ ...card, textAlign: 'center' }}><h1 style={{ margin: '0 0 6px', fontSize: 26, color: '#f37029' }}>Daily Mastermind</h1>Nothing here yet. {canEdit ? 'Start the first one above.' : 'Your Lead will post the first one soon.'}</div>}
        {m && <>
          {m.mm_date !== localDate() && <div className="no-print" style={{ ...card, background: '#fff3cd', color: '#5f4700', fontSize: 15 }}>This is from {prettyDate(m.mm_date)}{m.mm_date < localDate() && all[0]?.id === m.id ? '. Today’s isn’t posted yet.' : '.'}</div>}
          <MastermindView m={m} />
          <div className="no-print" style={{ ...card, textAlign: 'center' }}>
            {gotIt ? <strong style={{ color: '#2e6330' }}>✓ You&rsquo;ve got it</strong>
              : <button disabled={busy} onClick={ack} style={{ background: '#3a7b3c', color: '#fff', border: 'none', borderRadius: 10, padding: '14px 26px', fontSize: 17, fontFamily: 'Cooper Black, serif', cursor: 'pointer' }}>I was here and I&rsquo;ve got it</button>}
            {acks.length > 0 && <p style={{ margin: '10px 0 0', fontSize: 14, color: '#6b5a49' }}>{acks.map(a => a.name).join(', ')}</p>}
          </div>
        </>}
        {all.length > 1 && <div className="no-print" style={card}>
          <label style={{ fontSize: 14, fontWeight: 700, color: '#543c2d' }}>Other shifts{' '}
            <select aria-label="Other shifts" value={openId || ''} onChange={e => { setOpenId(e.target.value); window.scrollTo(0, 0) }} style={{ padding: '9px 11px', borderRadius: 8, border: '1px solid #c9bdae', fontSize: 16, fontFamily: 'inherit', background: '#fff', color: '#2b2118', marginLeft: 6 }}>
              {all.map(x => <option key={x.id} value={x.id}>{prettyDate(x.mm_date)}, {x.shift}</option>)}
            </select>
          </label>
        </div>}
      </div>
    </MoodWrapper>
  )
}
