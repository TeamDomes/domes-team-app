import type { CSSProperties, ReactNode } from 'react'
import { prettyDate } from '@/lib/shiftNotes'
import type { Field, Mastermind } from '@/lib/mastermind'

const card: CSSProperties = { background: '#fff', borderRadius: 14, padding: '16px 20px', marginBottom: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.1)', color: '#3d3229' }

/** The finished sheet: read on a station, or printed on one page for the team board */
export default function MastermindView({ m }: { m: Mastermind }) {
  const t = m.data.text
  const has = (...keys: Field[]) => keys.some(k => t[k]?.trim())
  const line = (k: Field, label: string) => t[k]?.trim() ? (
    <div className="mm-line"><strong>{label}</strong> <span style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{t[k]}</span></div>
  ) : null
  const section = (n: string, title: string, min: string, children: ReactNode) => (
    <section className="mm-card" style={card}>
      <h2 style={{ margin: '0 0 8px', fontSize: 19, color: '#543c2d', display: 'flex', justifyContent: 'space-between', gap: 10 }}>
        <span>{n && <span style={{ color: '#f37029' }}>{n} </span>}{title}</span>
        <span style={{ fontSize: 13, color: '#7a6a5c', fontFamily: 'Cooper Light, system-ui, sans-serif', whiteSpace: 'nowrap', paddingTop: 4 }}>{min}</span>
      </h2>
      {children}
    </section>
  )
  const practice = m.data.practice.filter(p => p.guest.trim() || p.we.trim())
  const slow = [...m.data.slow, t.passport?.trim() && `Passport module with ${t.passport}`, t.slow_other?.trim()].filter(Boolean)

  return (
    <div className="mm-sheet">
      <style>{`
        .mm-line { font-size: 16px; line-height: 1.5; margin-top: 5px; }
        .mm-line strong { color: #543c2d; }
        .mm-print-only { display: none; }
        @media print {
          @page { size: letter; margin: 0.45in; }
          html, body { background: #fff !important; }
          .no-print, .mm-bg { display: none !important; }
          .mm-page { padding: 0 !important; max-width: none !important; }
          .mm-card { box-shadow: none !important; border: 1px solid #b9ab99; border-radius: 6px !important; padding: 6px 10px !important; margin-bottom: 6px !important; break-inside: avoid; background: #fff !important; }
          .mm-card h2 { font-size: 13px !important; margin-bottom: 2px !important; }
          .mm-line { font-size: 11.5px; line-height: 1.35; margin-top: 2px; }
          .mm-title { font-size: 20px !important; }
          .mm-meta { color: #3d3229 !important; font-size: 13px !important; }
          .mm-focus { font-size: 17px !important; }
          .mm-print-only { display: block; }
        }
      `}</style>
      <h1 className="mm-title" style={{ margin: '0 0 2px', fontSize: 30, color: '#f37029' }}>Daily Mastermind</h1>
      <p className="mm-meta" style={{ margin: '0 0 12px', fontSize: 15, color: 'var(--theme-text)' }}>
        {prettyDate(m.mm_date)} · {m.shift}{t.led_by ? ` · led by ${t.led_by}` : ''}{t.lead_on_duty ? ` · lead on duty: ${t.lead_on_duty}` : ''}
      </p>
      {has('win') && section('1', 'Start With a Win', '1 min', line('win', ''))}
      {has('focus', 'why', 'great', 'angle') && (
        <section className="mm-card" style={{ ...card, background: '#f4e6b4' }}>
          <h2 style={{ margin: '0 0 4px', fontSize: 19, color: '#543c2d', display: 'flex', justifyContent: 'space-between' }}><span><span style={{ color: '#c2500f' }}>2 </span>This Week&rsquo;s Focus</span><span style={{ fontSize: 13, color: '#6b5a49', fontFamily: 'Cooper Light, system-ui, sans-serif', paddingTop: 4 }}>2 min</span></h2>
          {t.focus && <p className="mm-focus" style={{ margin: '2px 0 6px', fontSize: 24, fontFamily: 'Cooper Black, serif', color: '#2e6330', overflowWrap: 'anywhere' }}>{t.focus}</p>}
          {line('angle', 'Today:')}{line('why', 'Why guests feel it:')}{line('great', 'Great looks like:')}
        </section>
      )}
      {has('product', 'category', 'story', 'label', 'used', 'goes_with', 'say') && section('3', 'Product Spotlight', '3 min', <>
        {(t.product || t.category) && <div className="mm-line"><strong>{t.product || t.category}</strong>{t.product && t.category ? ` (${t.category})` : ''}</div>}
        {line('story', 'The story:')}{line('label', 'On the label:')}{line('used', 'How it’s used, how long to feel:')}{line('goes_with', 'Goes well with:')}{line('say', 'How I say it to a guest:')}
      </>)}
      {practice.length > 0 && section('4', 'Practice It', '2 min', practice.map((p, i) => (
        <div key={i} className="mm-line">{p.guest && <><strong>Guest:</strong> {p.guest} </>}{p.we && <><strong>We:</strong> {p.we}</>}</div>
      )))}
      {(has('out', 'instead', 'new', 'promos', 'from_note', 'goal', 'floor', 'vault', 'cross', 'phones') || slow.length > 0) && section('5', 'Know the Shift', '2 min', <>
        {line('goal', 'Our goal today:')}{line('from_note', 'From last shift:')}{line('out', 'Out of stock:')}{line('instead', 'Offer instead:')}{line('new', 'New on the shelf:')}{line('promos', 'Promos:')}
        {line('floor', 'Sales floor:')}{line('vault', 'Vault / fulfillment:')}{line('cross', 'Crosses over when busy:')}{line('phones', 'Phones and online orders:')}
        {slow.length > 0 && <div className="mm-line"><strong>When it&rsquo;s slow, we:</strong> {slow.join(' · ')}</div>}
      </>)}
      {has('asked', 'answer') && section('', 'You Asked. Here Is the Answer.', '', <>{line('asked', 'You asked:')}{line('answer', 'The answer:')}</>)}
      <div className="mm-print-only mm-line" style={{ marginTop: 8 }}>
        <strong>I was here and I&rsquo;ve got it</strong> (name and initials)
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0 18px' }}>
          {Array.from({ length: 8 }, (_, i) => <div key={i} style={{ borderBottom: '1px solid #7a6a5c', height: 24 }} />)}
        </div>
      </div>
    </div>
  )
}
