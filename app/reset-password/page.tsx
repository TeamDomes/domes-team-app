'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import { supabase } from '@/lib/supabase'

const input: CSSProperties = { width: '100%', padding: '14px 16px', borderRadius: 10, border: '2px solid #e0d9c8', fontSize: 16, marginBottom: 12, boxSizing: 'border-box', fontFamily: 'Cooper Light, system-ui, sans-serif' }

// Two ways in: signed in and choosing a new password, or arriving from a "Forgot password?" email link
// (supabase-js signs the person in from the link).
export default function ResetPasswordPage() {
  const [email, setEmail] = useState<string | null>(null)
  const [ready, setReady] = useState(false)
  const [password, setPassword] = useState('')
  const [again, setAgain] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [done, setDone] = useState(false)
  const [next, setNext] = useState('/dashboard')

  useEffect(() => {
    const n = new URLSearchParams(window.location.search).get('next')
    if (n === '/meetings') setNext(n)
    supabase.auth.getUser().then(({ data }) => { setEmail(data.user?.email || null); setReady(true) })
  }, [])

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (password.length < 10) { setError('Use at least 10 characters.'); return }
    if (/^domes\d*!*$/i.test(password)) { setError('That’s too close to the starter password. Pick something only you would know.'); return }
    if (password !== again) { setError('The two passwords don’t match.'); return }
    setSaving(true); setError('')
    const { error: err } = await supabase.auth.updateUser({ password })
    setSaving(false)
    if (err) setError(err.message)
    else setDone(true)
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, boxSizing: 'border-box', backgroundColor: '#f4e6b4', fontFamily: 'Cooper Light, system-ui, sans-serif', color: '#3d3229' }}>
      <div style={{ background: '#fff', borderRadius: 20, padding: '36px 32px', width: '100%', maxWidth: 400, boxSizing: 'border-box', boxShadow: '0 8px 40px rgba(84,60,45,0.15)' }}>
        <h1 style={{ margin: '0 0 8px', fontSize: 24, color: '#543c2d' }}>Choose a new password</h1>
        {!ready ? <p>Loading...</p>
          : done ? <><p>Your password is changed. Use it the next time you sign in.</p><a href={next} style={{ color: '#2e6330', fontWeight: 700 }}>Continue</a></>
          : !email ? <p>This link has expired or was already used. <a href="/login" style={{ color: '#2e6330' }}>Go to sign in</a></p>
          : (
            <form onSubmit={submit}>
              <p style={{ margin: '0 0 16px', fontSize: 14, color: '#6b5a49' }}>For {email}. Use at least 10 characters, and don&rsquo;t share it.</p>
              <input type="email" autoComplete="username" value={email} readOnly hidden />
              <input type="password" autoComplete="new-password" aria-label="New password" placeholder="New password" value={password} onChange={e => setPassword(e.target.value)} required style={input} />
              <input type="password" autoComplete="new-password" aria-label="New password again" placeholder="New password again" value={again} onChange={e => setAgain(e.target.value)} required style={input} />
              {error && <p role="alert" style={{ color: '#b71c1c', fontSize: 14, margin: '0 0 12px' }}>{error}</p>}
              <button type="submit" disabled={saving} style={{ width: '100%', padding: 14, background: '#3a7b3c', color: '#fff', border: 'none', borderRadius: 10, fontSize: 16, fontFamily: 'Cooper Black, serif', cursor: 'pointer', opacity: saving ? 0.7 : 1 }}>{saving ? 'Saving...' : 'Save password'}</button>
            </form>
          )}
      </div>
    </div>
  )
}
