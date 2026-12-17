'use client'

import { useEffect, useMemo, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import MoodWrapper from '@/components/MoodWrapper'
import Lesson from '@/components/learning/Lesson'
import { visibleModules, canSeeModule, getModule, getTrack, shuffle, moduleStatus, PASS_PERCENT, type ProgressRow, type QuizQuestion } from '@/lib/learning'
import { loadMe, loadLearnerData, passedSet, activeSet, type Me, type Ack } from '@/lib/learning/data'
import { awardForQuiz, type Earned } from '@/lib/learning/rewards'
import { POINTS } from '@/lib/points'
import { HANDBOOK_PDF } from '@/lib/learning/handbook'

type Phase = 'learn' | 'quiz' | 'result' | 'ack' | 'done'
interface Shown extends QuizQuestion { order: number[] } // order[i] = original option index shown at position i

export default function ModulePage() {
  const { moduleId } = useParams() as { moduleId: string }
  const router = useRouter()
  const mod = getModule(moduleId)
  const track = mod ? getTrack(mod.track) : undefined

  const [me, setMe] = useState<Me | null>(null)
  const [row, setRow] = useState<ProgressRow | null>(null)
  const [acks, setAcks] = useState<Ack[]>([])
  const [active, setActive] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(true)
  const [step, setStep] = useState(0)
  const [phase, setPhase] = useState<Phase>('learn')
  const [questions, setQuestions] = useState<Shown[]>([])
  const [picks, setPicks] = useState<Record<number, number>>({})
  const [score, setScore] = useState(0)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [typedName, setTypedName] = useState('')
  const [agree, setAgree] = useState(false)
  const [openedDoc, setOpenedDoc] = useState(false)
  const [earned, setEarned] = useState<Earned[]>([])

  useEffect(() => {
    ;(async () => {
      const m = await loadMe()
      if (!m) { router.push('/login'); return }
      setMe(m)
      try {
        const d = await loadLearnerData(m.id)
        setRow(d.progress.find(p => p.module_id === moduleId) || null)
        setAcks(d.acks)
        setActive(activeSet(d.assignments))
      } catch (e: any) { setError(e.message) }
      setLoading(false)
    })()
  }, [router, moduleId])

  const nextModule = useMemo(() => {
    if (!mod) return undefined
    const list = visibleModules(me?.role, active).filter(m => m.track === mod.track)
    const i = list.findIndex(m => m.id === mod.id)
    return i >= 0 ? list[i + 1] : undefined
  }, [mod, me, active])

  if (!mod || !track) return <MoodWrapper><p style={{ textAlign: 'center', paddingTop: 120 }}>Module not found. <a href="/learn">Back to the Learning Zone</a></p></MoodWrapper>
  if (loading) return <MoodWrapper><p style={{ textAlign: 'center', paddingTop: 120, color: '#3a7b3c', fontSize: 18 }}>Loading...</p></MoodWrapper>
  if (!canSeeModule(mod, me?.role, active)) return <MoodWrapper><p style={{ textAlign: 'center', paddingTop: 120 }}>This training unlocks when an Admin activates the matching passport for you. <a href="/learn">Back to the Learning Zone</a></p></MoodWrapper>

  const ackSigned = mod.acknowledgment ? acks.some(a => a.doc_id === mod.acknowledgment!.docId) : true
  const section = mod.sections[step]
  const answeredAll = questions.length > 0 && questions.every((_, i) => picks[i] !== undefined)

  function startQuiz() {
    setQuestions(shuffle(mod!.quiz).map(q => ({ ...q, order: shuffle(q.options.map((_, i) => i)) })))
    setPicks({}); setError(''); setPhase('quiz'); window.scrollTo(0, 0)
  }

  async function submitQuiz() {
    if (!me || !answeredAll) return
    setSaving(true); setError('')
    const correct = questions.filter((q, i) => q.order[picks[i]] === q.answer).length
    const pct = Math.round((correct / questions.length) * 100)
    const passed = pct >= PASS_PERCENT
    const now = new Date().toISOString()
    const { error: aErr } = await supabase.from('learning_quiz_attempts').insert({
      team_member_id: me.id, module_id: mod!.id, score: pct, correct, total: questions.length, passed,
    })
    const next = {
      team_member_id: me.id,
      module_id: mod!.id,
      best_score: Math.max(pct, row?.best_score || 0),
      attempts: (row?.attempts || 0) + 1,
      passed_at: passed ? now : row?.passed_at || null,
      updated_at: now,
    }
    const { data: saved, error: pErr } = await supabase.from('learning_progress').upsert(next, { onConflict: 'team_member_id,module_id' }).select().single()
    setEarned([])
    if (aErr || pErr || !saved) { setError('Your answers were graded but NOT saved: ' + (aErr?.message || pErr?.message || 'no row returned') + '. Tell a Lead.'); }
    else {
      setRow(saved as ProgressRow)
      if (passed) {
        try {
          const d = await loadLearnerData(me.id)
          const got = await awardForQuiz({ memberId: me.id, mod: mod!, pct, passed, before: row, wasDue: moduleStatus(mod!, row || undefined) === 'refresh', passedAfter: passedSet(d.progress) })
          setEarned(got)
        } catch (e: any) { setError('Quiz saved, but points could not be awarded: ' + e.message + '. Tell a Lead.') }
      }
    }
    setSaving(false)
    setScore(pct); setPhase('result'); window.scrollTo(0, 0)
  }

  async function signAck() {
    if (!me || !mod!.acknowledgment || !typedName.trim() || !agree) return
    setSaving(true); setError('')
    const { data, error: e } = await supabase.from('learning_acknowledgments')
      .insert({ team_member_id: me.id, doc_id: mod!.acknowledgment.docId, typed_name: typedName.trim() }).select().single()
    setSaving(false)
    if (e || !data) { setError('Signature was NOT saved: ' + (e?.message || 'no row returned')); return }
    setAcks([...acks, data as Ack]); setPhase('done'); window.scrollTo(0, 0)
  }

  const passed = score >= PASS_PERCENT

  return (
    <MoodWrapper>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css" />
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '20px 16px 60px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <a href="/learn" style={pill}>{'←'} Learning Zone</a>
          <span style={{ ...pill, color: track.color, fontWeight: 700 }}><i className={`ti ${track.icon}`} /> {track.title}</span>
        </div>

        <div style={{ ...card, marginBottom: 14 }}>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <i className={`ti ${mod.icon}`} style={{ fontSize: 40, color: track.color }} />
            <div>
              <h1 style={{ margin: 0, fontSize: 26, color: '#2b2118', lineHeight: 1.2 }}>{mod.title}</h1>
              <p style={{ margin: '4px 0 0', color: '#7a6a5c', fontSize: 13 }}>{mod.minutes} min · {mod.source}{mod.audience ? ` · ${mod.audience}` : ''}</p>
              {!row?.passed_at && <p style={{ margin: '6px 0 0', fontSize: 13, color: '#a07800', fontWeight: 700 }}>Pass to earn {POINTS.LEARN_MODULE_PASS} DomeZapp points · +{POINTS.LEARN_PERFECT} for a perfect score</p>}
            </div>
          </div>
          {mod.track === 'handbook' && (
            <p style={{ margin: '12px 0 0', fontSize: 13, color: '#543c2d', background: '#f7f2ea', borderRadius: 8, padding: '8px 12px' }}>
              These lessons are <strong>plain-language summaries</strong> of the Employee Handbook. The official Handbook is the document that controls.{' '}
              <a href={HANDBOOK_PDF} target="_blank" rel="noreferrer" style={{ color: '#387dac', fontWeight: 700 }}>Open the full Handbook ↗</a>
            </p>
          )}
          {row?.passed_at && phase === 'learn' && (
            <p style={{ margin: '12px 0 0', fontSize: 13, color: '#3a7b3c' }}>✓ You passed this on {new Date(row.passed_at).toLocaleDateString()} ({row.best_score}%). Review anytime, or retake the quiz.</p>
          )}
          {row?.passed_at && phase === 'learn' && !ackSigned && (
            <button onClick={() => setPhase('ack')} style={{ ...btn, background: '#387dac', marginTop: 12 }}>Sign the {mod.acknowledgment?.title} {'→'}</button>
          )}
        </div>

        {error && <div style={{ ...card, background: '#fdecea', color: '#b71c1c', marginBottom: 14 }}>{error}</div>}

        {phase === 'learn' && (
          <>
            <div style={{ display: 'flex', gap: 6, marginBottom: 12, flexWrap: 'wrap' }}>
              {mod.sections.map((s, i) => (
                <button key={i} onClick={() => setStep(i)} title={s.heading} style={{ flex: 1, minWidth: 30, height: 8, border: 'none', borderRadius: 4, cursor: 'pointer', background: i <= step ? track.color : '#e4dccf' }} />
              ))}
            </div>
            <div style={{ ...card, minHeight: 260 }}>
              <p style={{ margin: '0 0 4px', fontSize: 12, color: '#999', letterSpacing: 1, textTransform: 'uppercase' }}>Part {step + 1} of {mod.sections.length}</p>
              <h2 style={{ margin: '0 0 14px', color: track.color, fontSize: 22 }}>{section.heading}</h2>
              {section.refs && section.refs.length > 0 && (
                <div style={{ border: '1px dashed #c8a84e', background: '#fdf8ea', borderRadius: 10, padding: '8px 12px', margin: '-4px 0 14px', fontSize: 13, color: '#6b5a4c' }}>
                  <strong style={{ letterSpacing: 1, fontSize: 11, color: '#a07800' }}>PLAIN-LANGUAGE SUMMARY</strong>
                  <span> · Read the official Handbook: </span>
                  {section.refs.map((r, i) => (
                    <span key={i}>{i > 0 && ' · '}<a href={`${HANDBOOK_PDF}#page=${r.page}`} target="_blank" rel="noreferrer" style={{ color: '#387dac', fontWeight: 700 }}>{r.label} (p. {r.page}) ↗</a></span>
                  ))}
                </div>
              )}
              <Lesson body={section.body} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14 }}>
              <button disabled={step === 0} onClick={() => { setStep(step - 1); window.scrollTo(0, 0) }} style={{ ...btnO, opacity: step === 0 ? 0.4 : 1 }}>{'←'} Back</button>
              {step < mod.sections.length - 1
                ? <button onClick={() => { setStep(step + 1); window.scrollTo(0, 0) }} style={{ ...btn, background: track.color }}>Next {'→'}</button>
                : <button onClick={startQuiz} style={{ ...btn, background: '#f37029' }}>Take the quiz ({mod.quiz.length} questions) {'→'}</button>}
            </div>
          </>
        )}

        {phase === 'quiz' && (
          <>
            <p style={{ ...card, padding: '12px 16px', margin: '0 0 12px', fontSize: 14 }}>Answer all {questions.length} questions. You need {PASS_PERCENT}% to pass. You can retake it as many times as you need.</p>
            {questions.map((q, qi) => (
              <div key={qi} style={{ ...card, marginBottom: 12 }}>
                <p style={{ margin: '0 0 10px', fontWeight: 700, color: '#2b2118', fontSize: 16 }}>{qi + 1}. {q.q}</p>
                {q.order.map((orig, pos) => {
                  const on = picks[qi] === pos
                  return (
                    <label key={pos} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '9px 12px', margin: '6px 0', borderRadius: 10, cursor: 'pointer', border: `2px solid ${on ? track.color : '#ece4d8'}`, background: on ? '#f3f8f3' : '#fff', fontSize: 15 }}>
                      <input type="radio" name={`q${qi}`} checked={on} onChange={() => setPicks({ ...picks, [qi]: pos })} style={{ marginTop: 4 }} />
                      <span>{q.options[orig]}</span>
                    </label>
                  )
                })}
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <button onClick={() => { setPhase('learn'); setStep(0) }} style={btnO}>Review lesson</button>
              <button disabled={!answeredAll || saving} onClick={submitQuiz} style={{ ...btn, background: '#3a7b3c', opacity: !answeredAll || saving ? 0.5 : 1 }}>{saving ? 'Saving...' : 'Submit answers'}</button>
            </div>
          </>
        )}

        {phase === 'result' && (
          <>
            <div style={{ ...card, textAlign: 'center', marginBottom: 14, border: `3px solid ${passed ? '#3a7b3c' : '#f37029'}` }}>
              <div style={{ fontSize: 54, fontFamily: 'Cooper Black, serif', color: passed ? '#3a7b3c' : '#f37029' }}>{score}%</div>
              <h2 style={{ margin: '0 0 6px', color: '#2b2118' }}>{passed ? 'Passed! Nice work.' : 'Not quite — review and try again.'}</h2>
              {earned.length > 0 && (
                <div style={{ margin: '10px 0 14px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  {earned.map((e, i) => (
                    <span key={i} style={{ background: '#ffcb1f', color: '#543c2d', borderRadius: 20, padding: '6px 16px', fontWeight: 700, fontFamily: 'Cooper Black, serif', fontSize: 16 }}>+{e.points} DomeZapp points · {e.label}</span>
                  ))}
                </div>
              )}
              <p style={{ margin: 0, color: '#7a6a5c' }}>{passed ? (mod.acknowledgment && !ackSigned ? 'One more step: sign the acknowledgment below.' : 'This module is complete.') : `You need ${PASS_PERCENT}% to pass. Check the explanations below.`}</p>
            </div>
            {questions.map((q, qi) => {
              const right = q.order[picks[qi]] === q.answer
              return (
                <div key={qi} style={{ ...card, marginBottom: 10, borderLeft: `5px solid ${right ? '#3a7b3c' : '#d32f2f'}` }}>
                  <p style={{ margin: '0 0 6px', fontWeight: 700, fontSize: 15 }}>{right ? '✓' : '✗'} {q.q}</p>
                  {!right && <p style={{ margin: '0 0 4px', fontSize: 14, color: '#b71c1c' }}>Your answer: {q.options[q.order[picks[qi]]]}</p>}
                  <p style={{ margin: '0 0 4px', fontSize: 14, color: '#3a7b3c' }}>Correct: {q.options[q.answer]}</p>
                  <p style={{ margin: 0, fontSize: 13, color: '#6b5a4c' }}>{q.why}</p>
                </div>
              )
            })}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, flexWrap: 'wrap', gap: 8 }}>
              {!passed && <button onClick={() => { setPhase('learn'); setStep(0) }} style={btnO}>Review lesson</button>}
              {!passed && <button onClick={startQuiz} style={{ ...btn, background: '#f37029' }}>Retake quiz</button>}
              {passed && mod.acknowledgment && !ackSigned && <button onClick={() => setPhase('ack')} style={{ ...btn, background: '#387dac', marginLeft: 'auto' }}>Sign acknowledgment {'→'}</button>}
              {passed && (!mod.acknowledgment || ackSigned) && <NextButtons next={nextModule} router={router} />}
            </div>
          </>
        )}

        {phase === 'ack' && mod.acknowledgment && (
          <div style={{ ...card, border: '2px solid #387dac' }}>
            <h2 style={{ marginTop: 0, color: '#387dac' }}>{mod.acknowledgment.title}</h2>
            {mod.acknowledgment.fullDocUrl && (
              <div style={{ background: '#eef5fb', borderRadius: 10, padding: 14, marginBottom: 12, fontSize: 15 }}>
                <p style={{ margin: '0 0 10px' }}><strong>Step 1:</strong> Open and read the full {mod.acknowledgment.fullDocTitle}. The Learning Zone lessons are plain-language summaries — this is the official document you are acknowledging.</p>
                <a href={mod.acknowledgment.fullDocUrl} target="_blank" rel="noreferrer" onClick={() => setOpenedDoc(true)} style={{ ...btn, background: '#387dac', display: 'inline-block', textDecoration: 'none' }}>
                  {openedDoc ? '✓ Opened — open again ↗' : 'Open the full Handbook ↗'}
                </a>
              </div>
            )}
            <p style={{ fontSize: 15, lineHeight: 1.65, color: '#3d3229', background: '#f7f4ee', padding: 16, borderRadius: 10 }}>{mod.acknowledgment.fullDocUrl && <strong>Step 2: </strong>}{mod.acknowledgment.text}</p>
            <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', margin: '14px 0', fontSize: 15, opacity: mod.acknowledgment.fullDocUrl && !openedDoc ? 0.45 : 1 }}>
              <input type="checkbox" disabled={!!mod.acknowledgment.fullDocUrl && !openedDoc} checked={agree} onChange={e => setAgree(e.target.checked)} style={{ marginTop: 4 }} />
              <span>{mod.acknowledgment.fullDocUrl ? 'I have opened and read the full Employee Handbook, and I agree to the statement above.' : 'I have read and agree to the statement above.'}</span>
            </label>
            <label style={{ display: 'block', fontSize: 13, color: '#7a6a5c', marginBottom: 4 }}>Type your full legal name to sign</label>
            <input value={typedName} onChange={e => setTypedName(e.target.value)} placeholder={me?.full_name || 'Full name'} style={{ width: '100%', boxSizing: 'border-box', padding: '10px 12px', fontSize: 20, border: '1px solid #ccc', borderRadius: 8, fontFamily: 'Hanley Script, cursive' }} />
            <p style={{ fontSize: 12, color: '#999' }}>Signed electronically on {new Date().toLocaleDateString()} as {me?.full_name}.</p>
            <button disabled={!agree || !typedName.trim() || saving} onClick={signAck} style={{ ...btn, background: '#387dac', opacity: !agree || !typedName.trim() || saving ? 0.5 : 1 }}>{saving ? 'Saving...' : 'Sign'}</button>
          </div>
        )}

        {phase === 'done' && (
          <div style={{ ...card, textAlign: 'center' }}>
            <i className="ti ti-rosette-discount-check" style={{ fontSize: 56, color: '#3a7b3c' }} />
            <h2 style={{ color: '#3a7b3c' }}>Signed and saved. Thank you!</h2>
            {mod.acknowledgment?.fullDocUrl && (
              <p style={{ background: '#fff7e0', borderLeft: '4px solid #f37029', borderRadius: 8, padding: '12px 16px', textAlign: 'left', fontSize: 15 }}>
                <strong>One more step:</strong> also sign the Employee Handbook signature page in the <strong>Worksight employee portal</strong>. Your trainer will stamp it on your passport.
              </p>
            )}
            <NextButtons next={nextModule} router={router} />
          </div>
        )}
      </div>
    </MoodWrapper>
  )
}

function NextButtons({ next, router }: { next?: { id: string; title: string }; router: ReturnType<typeof useRouter> }) {
  return (
    <div style={{ display: 'flex', gap: 8, marginLeft: 'auto', justifyContent: 'center', flexWrap: 'wrap' }}>
      <button onClick={() => router.push('/learn')} style={btnO}>Learning Zone</button>
      <button onClick={() => router.push('/learn/passport')} style={btnO}>My Passport</button>
      {next && <button onClick={() => router.push(`/learn/${next.id}`)} style={{ ...btn, background: '#3a7b3c' }}>Next: {next.title} {'→'}</button>}
    </div>
  )
}

const card: React.CSSProperties = { background: 'rgba(255,255,255,0.96)', borderRadius: 16, padding: 20, boxShadow: '0 2px 10px rgba(0,0,0,0.08)' }
const pill: React.CSSProperties = { background: 'rgba(255,255,255,0.92)', border: '1px solid rgba(0,0,0,0.12)', padding: '8px 16px', borderRadius: 20, fontSize: 13, color: '#333', textDecoration: 'none', boxShadow: '0 2px 6px rgba(0,0,0,0.1)', display: 'inline-flex', alignItems: 'center', gap: 6 }
const btn: React.CSSProperties = { color: '#fff', border: 'none', borderRadius: 24, padding: '11px 22px', fontSize: 15, fontWeight: 700, cursor: 'pointer', fontFamily: 'Cooper Light, system-ui, sans-serif' }
const btnO: React.CSSProperties = { background: '#fff', color: '#543c2d', border: '1px solid #d8cfc2', borderRadius: 24, padding: '11px 22px', fontSize: 15, cursor: 'pointer', fontFamily: 'Cooper Light, system-ui, sans-serif' }
