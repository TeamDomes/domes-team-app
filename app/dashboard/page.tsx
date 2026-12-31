'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import { awardPoints, POINTS } from '@/lib/points'
import { MOODS, MOOD_KEYS, DEFAULT_MOOD, moodBackground, type MoodKey } from '@/lib/moods'
import { goesBy } from '@/lib/names'

/* ── nav sections with headers ── */
const navSections = [
  { title: 'Leads', leadsOnly: true, items: [
    { label: 'Daily Mastermind', href: '/mastermind',    icon: 'ti-bulb',             desc: 'This shift’s huddle', bg: '#f37029', text: '#fff' },
    { label: 'Shift Notes',   href: '/shift-notes',     icon: 'ti-notes',            desc: 'Read first, write before you leave', bg: '#3a7b3c', text: '#fff' },
    { label: 'AGM Meeting',    href: '/meetings',      icon: 'ti-users-group',      desc: 'Weekly agenda', bg: '#543c2d', text: '#f4e6b4', agmOnly: true },
  ]},
  { title: 'Today', budtendersOnly: true, items: [
    { label: 'Daily Mastermind', href: '/mastermind',    icon: 'ti-bulb',             desc: 'This shift’s huddle', bg: '#f37029', text: '#fff' },
  ]},
  { title: 'Learn', items: [
    { label: 'Learning Zone', href: '/learn',           icon: 'ti-school',           desc: 'Training & Handbook', bg: '#1f3b57', text: '#f4e6b4' },
    { label: 'My Passport',   href: '/learn/passport',  icon: 'ti-plane-departure',  desc: 'Onboarding stamps',   bg: '#c8a84e', text: '#1a2f2a' },
    { label: 'How DomeZapp Works', href: '/points-guide', icon: 'ti-help-circle',   desc: 'Every way to earn points', bg: '#f37029', text: '#fff' },
  ]},
  { title: 'Performance', items: [
    { label: 'My Stats',      href: '/stats',          icon: 'ti-chart-bar',        desc: 'How Am I Doing?',   bg: '#387dac', text: '#fff' },
    { label: 'BINGO',         href: '/bingo',          icon: 'ti-target',           desc: 'Weekly card',       bg: '#7b5ea7', text: '#fff' },
  ]},
  { title: 'Team', items: [
    { label: 'Appreciations', href: '/appreciations',  icon: 'ti-heart-handshake',  desc: 'Spread The Love',   bg: '#f37029', text: '#fff' },
    { label: 'Wall of Love',  href: '/wall-of-love',    icon: 'ti-star',            desc: 'Google reviews',    bg: '#ffcb1f', text: '#543c2d' },
  ]},
  { title: 'Culture', items: [
    { label: 'Partners',      href: '/grower',          icon: 'ti-plant',           desc: 'Brand spotlight',   bg: '#543c2d', text: '#f4e6b4' },
    { label: 'Product Reviews', href: '/reviews',        icon: 'ti-message-star',    desc: 'Share your thoughts', bg: '#2d6b9e', text: '#fff' },
  ]},
  { title: 'Games', items: [
    { label: 'Trivia',        href: '/trivia',        icon: 'ti-brain',            desc: 'Test Your Knowledge', bg: '#c8a84e', text: '#1a2f2a' },
    { label: 'Wordle',        href: '/wordle',         icon: 'ti-vocabulary',       desc: 'Word puzzle',       bg: '#2d9e75', text: '#fff' },
  ]},
]

export default function Dashboard() {
  const [userEmail, setUserEmail] = useState('')
  const [teamMember, setTeamMember] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const [totalPoints, setTotalPoints] = useState(0)
  const [weekPoints, setWeekPoints] = useState(0)
  const [celebrations, setCelebrations] = useState<any[]>([])
  const [hasQuestionnaire, setHasQuestionnaire] = useState(true)
  const [leaderboard, setLeaderboard] = useState<Record<string, { name: string; value: number }[]>>({})
  const [lbWeek, setLbWeek] = useState('')
  const [currentMood, setCurrentMood] = useState<MoodKey>(DEFAULT_MOOD)
  const [showMoodPicker, setShowMoodPicker] = useState(false)
  const [newProducts, setNewProducts] = useState<any[]>([])
  const [starterPassword, setStarterPassword] = useState(false)
  const [inAgmMeeting, setInAgmMeeting] = useState(false)

  useEffect(() => {
    async function loadUser() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push('/login'); return }
      setUserEmail(user.email || '')
      supabase.rpc('in_agm_meeting').then(({ data }) => setInAgmMeeting(data === true))
      supabase.rpc('uses_starter_password').then(({ data }) => setStarterPassword(data === true))
      const { data: member } = await supabase.from('team').select('*').eq('email', user.email).single()
      if (member) {
        setTeamMember(member)
        if (member.current_mood && MOODS[member.current_mood as MoodKey]) {
          setCurrentMood(member.current_mood as MoodKey)
        }
        if (!member.auth_user_id) { await supabase.from('team').update({ auth_user_id: user.id }).eq('id', member.id) }
        await loadPoints(member.id)
        await checkQuestionnaire(member.id)
      }
      await loadCelebrations()
      await loadLeaderboard()
      await loadNewProducts()
      setLoading(false)
    }
    loadUser()
  }, [router])

  async function loadLeaderboard() {
    const { data: teamData } = await supabase.from('team').select('id, full_name, role, is_active')
    const nameMap: Record<string, string> = {}
    const budtenderIds = new Set<string>()
    ;(teamData || []).forEach((t: any) => {
      nameMap[t.id] = t.full_name
      if (t.role === 'Budtender' && t.is_active !== false) budtenderIds.add(t.id)
    })
    const { data: allStats } = await supabase
      .from('weekly_stats')
      .select('team_member_id, average_basket, total_net_sales, hours_worked, upsell_pct, week_ending')
      .order('week_ending', { ascending: false })
    if (!allStats || allStats.length === 0) return
    const latestWeek = allStats[0].week_ending
    setLbWeek(latestWeek)
    const weekStats = allStats.filter((s: any) => s.week_ending === latestWeek && budtenderIds.has(s.team_member_id))
    const metrics: Record<string, { calc: (s: any) => number }> = {
      'Sales / Hour': { calc: s => s.hours_worked ? Number(s.total_net_sales) / Number(s.hours_worked) : 0 },
      'Average Basket': { calc: s => Number(s.average_basket) || 0 },
      'Upsell %': { calc: s => Number(s.upsell_pct) || 0 },
    }
    const lb: Record<string, { name: string; value: number }[]> = {}
    Object.entries(metrics).forEach(([label, { calc }]) => {
      lb[label] = weekStats
        .map((s: any) => ({ name: nameMap[s.team_member_id] || 'Unknown', value: calc(s) }))
        .filter(r => r.value > 0)
        .sort((a, b) => b.value - a.value)
        .slice(0, 3)
    })
    setLeaderboard(lb)
  }

  async function loadNewProducts() {
    // Find products that appeared on the Dutchie menu in the last 7 days
    const oneWeekAgo = new Date()
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7)
    const cutoff = oneWeekAgo.toISOString().split('T')[0]
    const { data: recentProducts } = await supabase
      .from('products')
      .select('id, name, brand, category')
      .gte('menu_added_date', cutoff)
      .order('name')
      .limit(50)
    setNewProducts(recentProducts || [])
  }

  async function checkQuestionnaire(memberId: string) {
    const { data } = await supabase.from('staff_questionnaire').select('id').eq('team_member_id', memberId).single()
    setHasQuestionnaire(!!data)
  }

  async function loadCelebrations() {
    const { data: allMembers } = await supabase.from('team').select('full_name, birthday, hire_date, is_active').eq('is_active', true)
    if (!allMembers) return
    const today = new Date()
    const m = today.getMonth() + 1
    const d = today.getDate()
    const items: any[] = []
    allMembers.forEach((member: any) => {
      if (member.birthday) {
        const bday = new Date(member.birthday + 'T12:00:00')
        if (bday.getMonth() + 1 === m && bday.getDate() === d) {
          items.push({ name: member.full_name, type: 'birthday' })
        }
      }
      if (member.hire_date) {
        const hd = new Date(member.hire_date + 'T12:00:00')
        if (hd.getDate() === d && hd.getFullYear() <= today.getFullYear()) {
          const monthDiff = (today.getFullYear() - hd.getFullYear()) * 12 + (m - (hd.getMonth() + 1))
          if (monthDiff > 0 && monthDiff % 6 === 0) {
            let label = ''
            if (monthDiff % 12 === 0) { label = `${monthDiff / 12}-Year` }
            else if (monthDiff === 6) label = '6-Month'
            else if (monthDiff === 18) label = '18-Month'
            else if (monthDiff === 30) label = '30-Month'
            else { label = `${Math.floor(monthDiff / 12)}½-Year` }
            items.push({ name: member.full_name, type: 'anniversary', label })
          }
        }
      }
    })
    setCelebrations(items)
  }

  async function loadPoints(memberId: string) {
    const { data: allPts } = await supabase.from('points_log').select('points, created_at').eq('team_member_id', memberId)
    if (!allPts) return
    const total = allPts.reduce((sum: number, p: any) => sum + p.points, 0)
    setTotalPoints(total)
    const now = new Date()
    const monday = new Date(now)
    const dow = now.getDay()
    monday.setDate(now.getDate() - (dow === 0 ? 6 : dow - 1))
    monday.setHours(0, 0, 0, 0)
    const week = allPts.filter((p: any) => new Date(p.created_at) >= monday).reduce((sum: number, p: any) => sum + p.points, 0)
    setWeekPoints(week)
  }

  const handleSignOut = async () => { await supabase.auth.signOut(); router.push('/login') }

  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: MOODS[currentMood].bg }}>
      <p style={{ color: MOODS[currentMood].accent, fontSize: 18, fontFamily: 'Cooper Light, system-ui, sans-serif' }}>Loading...</p>
    </div>
  )

  const displayName = teamMember ? goesBy(teamMember) : userEmail
  const role = teamMember?.role || 'Admin'
  const type = teamMember?.type || ''
  const activeMood = MOODS[currentMood]
  const headerColor = activeMood.textColor
  const headerMuted = activeMood.mutedColor
  const btnBg = 'rgba(255,255,255,0.92)'
  const btnBorder = 'rgba(0,0,0,0.12)'
  const btnText = '#333'
  const nextTier = totalPoints < 500 ? 500 : totalPoints < 1000 ? 1000 : totalPoints < 1500 ? 1500 : null
  const tierLabel = totalPoints < 500 ? '$5 Reward' : totalPoints < 1000 ? '$15 Reward' : totalPoints < 1500 ? '$25 Reward' : 'Max Tier!'
  const progress = nextTier ? Math.min(100, Math.round((totalPoints / nextTier) * 100)) : 100

  const lbIcons: Record<string, string> = { 'Sales / Hour': 'ti-coin', 'Average Basket': 'ti-shopping-cart', 'Upsell %': 'ti-trending-up' }
  const lbColors: Record<string, string> = { 'Sales / Hour': '#34d399', 'Average Basket': '#60a5fa', 'Upsell %': '#c084fc' }
  const formatLb = (label: string, v: number) => label === 'Upsell %' ? v.toFixed(1) + '%' : '$' + v.toFixed(2)

  return (
    <div style={{
      minHeight: '100vh',
      fontFamily: 'Cooper Light, system-ui, sans-serif',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Tabler icons CDN */}
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css" />

      <style>{`
        .tile-hover { transition: transform 0.2s, box-shadow 0.2s; }
        .tile-hover:hover { transform: scale(1.04) !important; box-shadow: 0 8px 25px rgba(0,0,0,0.3) !important; }
        .tile-hover .tile-desc { opacity: 0; transition: opacity 0.2s; }
        .tile-hover:hover .tile-desc { opacity: 0.7 !important; }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .celebration-banner {
          position: relative; border-radius: 14px; padding: 24px 20px;
          margin-bottom: 16px; text-align: center; overflow: hidden;
        }
        .celebration-banner .shimmer-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          background-size: 200% 100%; animation: shimmer 2.5s linear infinite;
        }
        @keyframes questionnairePulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(200,168,78,0.4); }
          50% { box-shadow: 0 0 20px 8px rgba(200,168,78,0.15); }
        }
        /* Phones: inline styles below are the desktop layout, so these need !important */
        @media (max-width: 640px) {
          .dash-page { padding: 14px !important; }
          .dash-header h1 { font-size: 19px !important; }
          .dash-header button { white-space: nowrap; padding: 8px 10px !important; }
          .dash-points { flex-direction: column; align-items: stretch !important; gap: 12px; }
          .dash-points-next { text-align: left !important; }
          .dash-points-bar { width: 100% !important; }
          .dash-admin-links { gap: 8px !important; margin-top: 12px !important; }
          .dash-admin-links a { font-size: 13px !important; }
          .dash-leaders { grid-template-columns: 1fr !important; }
          .dash-tiles .tile-hover {
            flex-direction: column !important; align-items: flex-start !important;
            padding: 14px !important; gap: 8px !important; min-width: 0;
          }
          .dash-tiles .tile-label { font-size: 15px !important; }
          .dash-tiles .tile-desc { display: none; }
        }
      `}</style>

      {/* ── Theme background ── */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', ...moodBackground(activeMood) }} />

      {/* ── Content ── */}
      <div className="dash-page" style={{ position: 'relative', zIndex: 3, padding: 20 }}>
        <div style={{ maxWidth: 960, margin: '0 auto' }}>

          {/* Header */}
          <div className="dash-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{
                width: 48, height: 48, flexShrink: 0, borderRadius: '50%', background: 'rgba(255,255,255,0.9)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '2px solid rgba(200,168,78,0.5)', overflow: 'hidden',
              }}>
                <img src="/images/domes-logo.png" alt="Domes" style={{ width: 36, objectFit: 'contain' }} />
              </div>
              <div>
                <h1 style={{ fontFamily: 'Cooper Black, serif', color: headerColor, fontSize: 22, margin: '0 0 2px', letterSpacing: -0.3 }}>
                  Welcome, {displayName}
                </h1>
                <p style={{ color: headerMuted, fontSize: 12, margin: 0 }}>{role}{type ? ` · ${type}` : ''}</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <button onClick={() => setShowMoodPicker(!showMoodPicker)} style={{
                background: btnBg, border: `0.5px solid ${btnBorder}`,
                color: btnText, padding: '7px 12px', borderRadius: 8, fontSize: 12, cursor: 'pointer',
                fontFamily: 'Cooper Light, system-ui, sans-serif',
              }}><i className="ti ti-palette" aria-hidden="true" /> Theme</button>
              <button onClick={handleSignOut} style={{
                background: btnBg, border: `0.5px solid ${btnBorder}`,
                color: btnText, padding: '7px 16px', borderRadius: 8, fontSize: 12, cursor: 'pointer',
                fontFamily: 'Cooper Light, system-ui, sans-serif',
              }}>Sign Out</button>
            </div>
          </div>

          {/* Theme Picker */}
          {showMoodPicker && (
            <div style={{
              background: '#fff', borderRadius: 14, padding: 20, marginBottom: 16,
              border: '1px solid rgba(84,60,45,0.15)', boxShadow: '0 4px 15px rgba(0,0,0,0.15)',
            }}>
              <p style={{ margin: '0 0 12px', fontSize: 14, color: '#543c2d', fontFamily: 'Cooper Black, serif' }}>
                Pick your background
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                {MOOD_KEYS.map(key => {
                  const mood = MOODS[key]
                  const isActive = key === currentMood
                  return (
                    <button
                      key={key}
                      aria-pressed={isActive}
                      onClick={async () => {
                        setCurrentMood(key)
                        setShowMoodPicker(false)
                        if (teamMember) {
                          await supabase.from('team').update({ current_mood: key }).eq('id', teamMember.id)
                        }
                      }}
                      style={{
                        background: '#fff', padding: 0, borderRadius: 10, overflow: 'hidden', cursor: 'pointer',
                        border: `3px solid ${isActive ? '#f37029' : 'rgba(84,60,45,0.15)'}`,
                      }}
                    >
                      <span style={{
                        display: 'block', height: 72, ...moodBackground(mood),
                        backgroundSize: mood.imageRepeat === 'repeat' ? '192px auto' : 'cover',
                      }} />
                      <span style={{ display: 'block', padding: '8px 4px', fontSize: 13, color: '#543c2d', fontFamily: 'Cooper Light, system-ui, sans-serif' }}>
                        {mood.label}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {starterPassword && (
            <div style={{ background: '#fff3cd', color: '#5f4700', borderRadius: 14, padding: '14px 18px', marginBottom: 16, fontSize: 15, boxShadow: '0 4px 15px rgba(0,0,0,0.15)' }}>
              You&rsquo;re still using the starter password everyone was given. <a href="/reset-password" style={{ color: '#5f4700', fontWeight: 700 }}>Choose your own</a>
            </div>
          )}

          {/* Celebrations */}
          {celebrations.map((c, i) => (
            <div key={i} className="celebration-banner" style={{
              background: c.type === 'birthday'
                ? 'linear-gradient(135deg, #c8a84e 0%, #f07030 50%, #e84593 100%)'
                : 'linear-gradient(135deg, #2d9e75 0%, #387dac 50%, #7b5ea7 100%)',
            }}>
              <div className="shimmer-overlay" />
              <p style={{ margin: 0, position: 'relative', zIndex: 1, fontFamily: 'Cooper Black, serif', fontSize: 24, color: '#fff', textShadow: '2px 2px 4px rgba(0,0,0,0.2)' }}>
                {c.type === 'birthday' ? `Happy Birthday, ${c.name}!` : `Happy ${c.label} Anniversary, ${c.name}!`}
              </p>
              <p style={{ margin: '6px 0 0', fontSize: 13, color: 'rgba(255,255,255,0.85)', position: 'relative', zIndex: 1 }}>
                {c.type === 'birthday' ? 'Celebrate with the Domes fam today!' : 'Thank you for being part of the Domes family!'}
              </p>
            </div>
          ))}

          {/* Points strip */}
          <div className="dash-points" style={{
            margin: '0 0 16px', padding: '18px 22px',
            background: '#f4e6b4', borderRadius: 14,
            border: '1px solid rgba(200,168,78,0.4)',
            boxShadow: '0 4px 15px rgba(0,0,0,0.15)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
              <span style={{ fontSize: 34, fontFamily: 'Cooper Black, serif', color: '#3a7b3c', letterSpacing: -1 }}>{totalPoints}</span>
              <a href="/points-guide" style={{ fontSize: 13, color: '#543c2d', textDecoration: 'none', borderBottom: '1px dashed #543c2d' }}>points</a>
              <span style={{ fontSize: 11, color: '#888', marginLeft: 4 }}>+{weekPoints} this week</span>
            </div>
            <div className="dash-points-next" style={{ textAlign: 'right' }}>
              <p style={{ margin: 0, fontSize: 11, color: '#888' }}>Next: {tierLabel}{nextTier ? ` at ${nextTier}` : ''}</p>
              <div className="dash-points-bar" style={{ width: 130, height: 5, background: 'rgba(0,0,0,0.1)', borderRadius: 4, marginTop: 5 }}>
                <div style={{ width: progress + '%', height: '100%', background: 'linear-gradient(90deg, #c8a84e, #e0bc50)', borderRadius: 4 }} />
              </div>
              {(role === 'Admin' || role === 'Lead') && (
                <div className="dash-admin-links" style={{ marginTop: 6, display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                  <a href="/admin/points" style={{ color: '#3a7b3c', fontSize: 11, textDecoration: 'none' }}>Points Report</a>
                  <span style={{ color: '#ccc', fontSize: 11 }}>|</span>
                  <a href="/admin/stats-overview" style={{ color: '#3a7b3c', fontSize: 11, textDecoration: 'none' }}>Team Stats</a>
                  <span style={{ color: '#ccc', fontSize: 11 }}>|</span>
                  <a href="/admin/stats" style={{ color: '#3a7b3c', fontSize: 11, textDecoration: 'none' }}>Import Stats</a>
                  <span style={{ color: '#ccc', fontSize: 11 }}>|</span>
                  <a href="/admin/catalog" style={{ color: '#3a7b3c', fontSize: 11, textDecoration: 'none' }}>Import Catalog</a>
                  <span style={{ color: '#ccc', fontSize: 11 }}>|</span>
                  <a href="/admin/trivia" style={{ color: '#3a7b3c', fontSize: 11, textDecoration: 'none' }}>Trivia</a>
                  <span style={{ color: '#ccc', fontSize: 11 }}>|</span>
                  <a href="/admin/team" style={{ color: '#3a7b3c', fontSize: 11, textDecoration: 'none' }}>Team</a>
                </div>
              )}
            </div>
          </div>

          {/* Leaderboard */}
          {Object.keys(leaderboard).length > 0 && (
            <div style={{
              padding: '20px 22px', marginBottom: 16,
              background: '#f4e6b4', borderRadius: 14,
              border: '1px solid rgba(84,60,45,0.15)',
              boxShadow: '0 4px 15px rgba(0,0,0,0.15)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#543c2d', letterSpacing: 1.5, textTransform: 'uppercase' as const, fontFamily: 'Cooper Black, serif' }}>
                  This week{"'"}s top 3
                </p>
                <span style={{ fontSize: 12, color: '#888', fontWeight: 600 }}>
                  Week ending {lbWeek ? new Date(lbWeek + 'T12:00:00').toLocaleDateString() : ''}
                </span>
              </div>
              <div className="dash-leaders" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
                {Object.entries(leaderboard).map(([label, rankings]) => {
                  const color = lbColors[label] || '#fff'
                  return (
                    <div key={label}>
                      <p style={{ margin: '0 0 12px', fontSize: 14, color: '#543c2d', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'Cooper Black, serif' }}>
                        <i className={`ti ${lbIcons[label]}`} style={{ fontSize: 18, color }} aria-hidden="true" />
                        {label}
                      </p>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        {rankings.map((r, i) => (
                          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontSize: 15, fontWeight: 700, color: i === 0 ? '#333' : '#555' }}>{r.name}</span>
                            <span style={{ fontSize: 15, fontWeight: 700, color: i === 0 ? color : '#777' }}>
                              {formatLb(label, r.value)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Get to Know You */}
          {!hasQuestionnaire && (
            <button
              className="tile-hover"
              onClick={() => router.push('/questionnaire')}
              style={{
                display: 'flex', alignItems: 'center', gap: 16, width: '100%',
                background: 'linear-gradient(135deg, #c8a84e 0%, #f07030 50%, #e84593 100%)',
                border: 'none', borderRadius: 14, padding: '18px 24px',
                cursor: 'pointer', textAlign: 'left', marginBottom: 16,
                animation: 'questionnairePulse 3s ease-in-out infinite',
              }}
            >
              <i className="ti ti-clipboard-text" style={{ fontSize: 32, color: '#fff' }} aria-hidden="true" />
              <div>
                <p style={{ margin: 0, fontFamily: 'Cooper Black, serif', fontSize: 16, color: '#fff' }}>Get to Know You</p>
                <p style={{ margin: '3px 0 0', fontSize: 12, color: 'rgba(255,255,255,0.85)' }}>Fill in once to add your fun facts to team trivia!</p>
              </div>
            </button>
          )}

          {/* Nav Tiles by Section */}
          {navSections.filter(s => {
            const lead = role === 'Admin' || role === 'Lead'
            return lead ? !s.budtendersOnly : !s.leadsOnly
          }).map((section) => (
            <div key={section.title} style={{ marginBottom: 8 }}>
              <p style={{
                fontFamily: 'Cooper Black, serif', fontSize: 12, color: '#f4e6b4',
                margin: '0 0 8px 0',
                background: 'rgba(84, 60, 45, 0.75)',
                display: 'inline-block',
                padding: '4px 14px',
                borderRadius: 20,
                letterSpacing: 0.8,
                textTransform: 'uppercase',
              }}>{section.title}</p>
              <div className="dash-tiles" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                {section.items.filter(i => !('agmOnly' in i) || inAgmMeeting).map((item) => (
                  <button
                    key={item.href}
                    className="tile-hover"
                    onClick={() => router.push(item.href)}
                    style={{
                      display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start',
                      background: item.bg,
                      border: 'none',
                      borderRadius: 14, padding: '20px 24px', cursor: 'pointer',
                      textAlign: 'left', width: '100%', minHeight: 80,
                      boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                      gap: 16,
                    }}
                  >
                    <i className={`ti ${item.icon}`} style={{
                      fontSize: 30, display: 'block',
                      color: item.text,
                      opacity: 0.85,
                    }} aria-hidden="true" />
                    <div>
                      <p className="tile-label" style={{
                        margin: 0, fontFamily: 'TAY Bone Quixote, Cooper Black, serif', fontSize: 18,
                        color: item.text,
                      }}>{item.label}</p>
                      <p className="tile-desc" style={{
                        margin: '4px 0 0', fontSize: 12,
                        color: item.text,
                        fontWeight: 'bold',
                        fontFamily: 'Cooper Light, system-ui, sans-serif',
                      }}>{item.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* New Products This Week */}
          {newProducts.length > 0 && (
            <div style={{
              padding: '20px 22px', marginBottom: 16, marginTop: 8,
              background: '#f4e6b4', borderRadius: 14,
              border: '1px solid rgba(84,60,45,0.15)',
              boxShadow: '0 4px 15px rgba(0,0,0,0.15)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <span style={{
                  background: '#f37029', color: '#fff', fontFamily: 'Cooper Black, serif',
                  fontSize: 11, padding: '4px 10px', borderRadius: 20, letterSpacing: 0.8,
                  textTransform: 'uppercase' as const,
                }}>NEW</span>
                <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#543c2d', letterSpacing: 1.5, textTransform: 'uppercase' as const, fontFamily: 'Cooper Black, serif' }}>
                  New Products This Week
                </p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {newProducts.map((p: any) => (
                  <div
                    key={p.id}
                    style={{
                      background: '#fff', borderRadius: 12, padding: '14px 18px',
                      display: 'flex', flexDirection: 'column',
                      gap: 4, border: '1px solid rgba(84,60,45,0.1)',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.06)',
                      flex: '1 1 calc(50% - 10px)', minWidth: 150,
                    }}
                  >
                    <span style={{
                      fontFamily: 'Cooper Black, serif', fontSize: 14, color: '#543c2d',
                    }}>{'🌿'} {p.name}</span>
                    <span style={{
                      fontFamily: 'Cooper Light, serif', fontSize: 12, color: '#3a7b3c',
                    }}>{p.category || 'Uncategorized'}{p.brand ? ` · ${p.brand}` : ''}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}

/* helper: "#c8a84e" → "200,168,78" */
function hexToRgb(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `${r},${g},${b}`
}
