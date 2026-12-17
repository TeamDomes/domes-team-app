'use client'

import MoodWrapper from '@/components/MoodWrapper'
import { POINTS } from '@/lib/points'
import { LEVELS } from '@/lib/learning/rewards'

// "How DomeZapp Works" — every way to earn points, the weekly cap, rewards, and the rules.
// Point values come from lib/points.ts where possible so this page stays in sync.

type Row = { activity: string; points?: number | string; note?: string }
const SECTIONS: { title: string; icon: string; color: string; capped: boolean; intro?: string; rows: Row[] }[] = [
  {
    title: 'Learning Zone', icon: '🎓', color: '#1f3b57', capped: false,
    intro: 'Training, the Employee Handbook, and On the Job modules. Open to everyone, including long-time staff.',
    rows: [
      { activity: 'Pass a module (first time)', points: POINTS.LEARN_MODULE_PASS },
      { activity: 'Score 100% on a module (first time)', points: POINTS.LEARN_PERFECT },
      { activity: 'Finish a whole section (Handbook, Training, or On the Job)', points: POINTS.LEARN_TRACK_COMPLETE },
      { activity: 'Re-pass a yearly refresher when it comes due', points: POINTS.LEARN_REFRESHER },
    ],
  },
  {
    title: 'BINGO', icon: '🎯', color: '#f37029', capped: false,
    intro: 'Squares are earned from the weekly stats upload every Monday.',
    rows: [
      { activity: 'B — Big Basket: 4+ transactions over $250 (PT: 3+)', points: POINTS.BINGO_SQUARE },
      { activity: 'I — In the Upsell: 10%+ upsell rate for the week', points: POINTS.BINGO_SQUARE },
      { activity: 'N — Near-Perfect Drawer: off by less than $0.50 at close', points: POINTS.BINGO_DRAWER },
      { activity: 'G — Got Here On Time: on time for every shift', points: POINTS.BINGO_ON_TIME },
      { activity: 'O — Oh Hey Google: mentioned by name in a Google review', points: '—', note: 'points come from the review itself' },
      { activity: 'BINGO! All 5 squares', points: POINTS.BINGO_WIN },
    ],
  },
  {
    title: 'Google Reviews', icon: '⭐', color: '#c8a84e', capped: false,
    rows: [
      { activity: 'A customer mentions you by name in a 4- or 5-star review', points: POINTS.GOOGLE_REVIEW_MENTION },
    ],
  },
  {
    title: 'Daily Games', icon: '🎮', color: '#3a7b3c', capped: true,
    rows: [
      { activity: 'Trivia — correct answer', points: POINTS.TRIVIA_CORRECT },
      { activity: 'Trivia — wrong answer (thanks for playing!)', points: POINTS.TRIVIA_WRONG },
      { activity: 'Wordle — solved it', points: POINTS.TRIVIA_CORRECT },
      { activity: 'Wordle — nice try', points: POINTS.TRIVIA_WRONG },
    ],
  },
  {
    title: 'Partner Spotlight', icon: '🌱', color: '#2d9e75', capped: true,
    rows: [
      { activity: 'Brand quiz — perfect score', points: POINTS.QUIZ_PERFECT },
      { activity: 'Brand quiz — partial score', points: POINTS.QUIZ_PARTIAL },
    ],
  },
  {
    title: 'Community', icon: '💛', color: '#7b5ea7', capped: true,
    rows: [
      { activity: 'Give an appreciation', points: POINTS.APPRECIATION_GIVEN },
      { activity: 'Receive an appreciation', points: POINTS.APPRECIATION_RECEIVED },
      { activity: 'Post to Pet Feed or Spotted', points: POINTS.POST_CREATED },
      { activity: 'Comment on a post', points: POINTS.COMMENT_POSTED },
      { activity: 'Getting to Know You questionnaire (one time)', points: POINTS.QUESTIONNAIRE_COMPLETE },
    ],
  },
]

const TIERS = [
  { pts: 500, reward: '$5 Reward' },
  { pts: 1000, reward: '$15 Reward' },
  { pts: 1500, reward: '$25 Reward' },
]

const BADGES = [
  ['First Steps', 'Pass your first module'],
  ['Handbook Hero', 'Pass every Employee Handbook module'],
  ['Cannabis Scholar', 'Pass all Cannabis & Customer Training'],
  ['Floor Pro', 'Pass every On the Job module'],
  ['Perfectionist', 'Score 100% on 5 modules'],
  ['Always Current', 'Complete a yearly refresher'],
]

const card: React.CSSProperties = { background: '#fff', borderRadius: 14, marginBottom: 16, overflow: 'hidden', boxShadow: '0 3px 12px rgba(0,0,0,0.1)' }
const body: React.CSSProperties = { fontFamily: 'Cooper Light, Georgia, serif', fontSize: 14, color: '#543c2d', lineHeight: 1.6 }

function Header({ icon, title, color, tag }: { icon: string; title: string; color: string; tag?: string }) {
  return (
    <div style={{ background: color, padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 10 }}>
      <span style={{ fontSize: 22 }}>{icon}</span>
      <h2 style={{ fontFamily: 'Cooper Black, Georgia, serif', fontSize: 18, color: color === '#ffcb1f' || color === '#c8a84e' ? '#543c2d' : '#fff', margin: 0, flex: 1 }}>{title}</h2>
      {tag && <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, background: 'rgba(255,255,255,0.9)', color: '#543c2d', borderRadius: 10, padding: '3px 8px' }}>{tag}</span>}
    </div>
  )
}

export default function HowDomeZappWorks() {
  return (
    <MoodWrapper>
      <div style={{ padding: 20 }}>
        <div style={{ maxWidth: 640, margin: '0 auto' }}>
          <div style={{ textAlign: 'right', marginBottom: 10 }}>
            <a href="/dashboard" style={{ background: 'rgba(255,255,255,0.92)', border: '1px solid rgba(0,0,0,0.12)', padding: '8px 16px', borderRadius: 20, fontSize: 13, fontFamily: 'Cooper Light, system-ui, sans-serif', color: '#333', textDecoration: 'none', boxShadow: '0 2px 6px rgba(0,0,0,0.1)', display: 'inline-block' }}>{'←'} Dashboard</a>
          </div>

          <div style={{ textAlign: 'center', marginTop: 10, marginBottom: 22 }}>
            <h1 style={{ fontFamily: 'Cooper Black, Georgia, serif', fontSize: 30, color: '#f37029', margin: 0, textShadow: '0 2px 6px rgba(0,0,0,0.15)' }}>How DomeZapp Works</h1>
            <p style={{ fontFamily: 'Cooper Light, Georgia, serif', fontSize: 13, color: '#fff', marginTop: 6, background: 'rgba(0,0,0,0.45)', padding: '4px 12px', borderRadius: 20, display: 'inline-block' }}>
              Every way to earn points, and how points become rewards
            </p>
          </div>

          <div style={card}>
            <div style={{ padding: '16px 18px', ...body }}>
              <strong>DomeZapp</strong> is our team app for recognizing great work. Your weekly stats, BINGO, games, appreciations, and the Learning Zone all earn you points, and points turn into rewards. Use it on shift, on Domes workstations; you&rsquo;re never expected to use it on your own time.
            </div>
          </div>

          {SECTIONS.map(sec => (
            <div key={sec.title} style={card}>
              <Header icon={sec.icon} title={sec.title} color={sec.color} tag={sec.capped ? 'WEEKLY CAP' : 'NO CAP'} />
              {sec.intro && <p style={{ ...body, margin: 0, padding: '10px 18px 0', fontSize: 13, color: '#7a6a5c' }}>{sec.intro}</p>}
              <div style={{ padding: '6px 0' }}>
                {sec.rows.map((r, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 18px', background: i % 2 === 0 ? '#fff' : '#f9f6ee', borderBottom: i < sec.rows.length - 1 ? '1px solid #f0ebe0' : 'none' }}>
                    <span style={{ ...body, flex: 1 }}>{r.activity}</span>
                    <span style={{ fontFamily: 'Cooper Black, Georgia, serif', fontSize: r.points === POINTS.BINGO_WIN ? 18 : 16, color: r.points === POINTS.BINGO_WIN ? '#f37029' : '#3a7b3c', marginLeft: 12, whiteSpace: 'nowrap', textAlign: 'right' }}>
                      {typeof r.points === 'number' ? `+${r.points.toLocaleString()}` : r.points}
                      {r.note && <div style={{ fontFamily: 'Cooper Light, Georgia, serif', fontSize: 11, color: '#999' }}>{r.note}</div>}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div style={card}>
            <Header icon="⏱️" title="The Weekly Cap" color="#543c2d" />
            <div style={{ padding: '12px 18px', ...body }}>
              Budtenders can earn up to <strong>500 points per week</strong> (Monday–Sunday) from <strong>Daily Games, Partner Spotlight, and Community</strong> combined.
              <br /><br />
              <strong>No cap</strong> on BINGO, Google Reviews, or the Learning Zone. Those are always worth going after.
            </div>
          </div>

          <div style={card}>
            <Header icon="🏆" title="Rewards" color="#ffcb1f" />
            <div style={{ padding: '6px 0' }}>
              {TIERS.map((t, i) => (
                <div key={t.pts} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 18px', background: i % 2 === 0 ? '#fff' : '#f9f6ee' }}>
                  <span style={body}>{t.pts.toLocaleString()} points</span>
                  <span style={{ fontFamily: 'Cooper Black, Georgia, serif', fontSize: 16, color: '#543c2d' }}>{t.reward}</span>
                </div>
              ))}
            </div>
            <div style={{ padding: '4px 18px 14px', ...body, fontSize: 13 }}>
              Your points are credited to your <strong>AIQ Loyalty account</strong>. Once they&rsquo;re credited, they&rsquo;re yours.
            </div>
          </div>

          <div style={card}>
            <Header icon="🌿" title="Learning Zone Levels & Badges" color="#3a7b3c" />
            <div style={{ padding: '12px 18px', ...body }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
                {LEVELS.map((l, i) => (
                  <span key={l.name} style={{ background: '#f2eee8', borderRadius: 12, padding: '4px 10px', fontSize: 13 }}>
                    <strong>{i + 1}. {l.name}</strong> {l.min > 0 ? `· ${l.min.toLocaleString()}` : ''}
                  </span>
                ))}
              </div>
              <div style={{ fontSize: 13, color: '#7a6a5c', marginBottom: 8 }}>Levels are based on the points you earn in the Learning Zone.</div>
              {BADGES.map(([n, d]) => (
                <div key={n} style={{ padding: '4px 0', borderBottom: '1px dotted #eee' }}><strong>{n}</strong> — {d}</div>
              ))}
            </div>
          </div>

          <div style={card}>
            <Header icon="📋" title="The Fine Print" color="#7a6a5c" />
            <div style={{ padding: '12px 18px', ...body }}>
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                <li>You can&rsquo;t earn the same points twice for the same thing (one trivia answer, one module pass, one review).</li>
                <li>Points still in DomeZapp (not yet credited to AIQ) are <strong>forfeited</strong> if you resign without at least <strong>two weeks&rsquo; written notice</strong>, or are terminated for cause.</li>
                <li>Your teammates see the leaderboard (names and rankings), not your sales numbers.</li>
                <li>DomeZapp data is never the only basis for discipline.</li>
                <li>Domes may change, pause, or end the points program at any time.</li>
              </ul>
              <p style={{ margin: '10px 0 0', fontSize: 13 }}>Full details: the DomeZapp &amp; BINGO module in the <a href="/learn" style={{ color: '#387dac' }}>Learning Zone</a>.</p>
            </div>
          </div>
        </div>
      </div>
    </MoodWrapper>
  )
}
