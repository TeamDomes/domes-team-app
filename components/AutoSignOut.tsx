'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { supabase } from '@/lib/supabase'

// Staff share the POS stations, so sign out anyone who walks away.
const MINUTES = 15
const MEETING_MINUTES = 60 // manager meetings are mostly talking
const WARN_SECONDS = 60
const KEY = 'last-activity' // shared by every tab in this browser

let fallback = 0 // if browser storage is unavailable
const read = () => { try { return Number(localStorage.getItem(KEY)) || fallback } catch { return fallback } }
const stamp = () => { fallback = Date.now(); try { localStorage.setItem(KEY, String(fallback)) } catch { /* storage unavailable */ } }

export default function AutoSignOut() {
  const path = usePathname()
  const [left, setLeft] = useState<number | null>(null)

  useEffect(() => {
    const exempt = path === '/' || path === '/login' || path === '/reset-password'
    const limit = (path === '/meetings' ? MEETING_MINUTES : MINUTES) * 60_000
    let leaving = false

    async function check() {
      if (exempt || leaving) return
      if (!read()) stamp()
      const remaining = read() + limit - Date.now()
      if (remaining > WARN_SECONDS * 1000) { setLeft(null); return }
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) return
      if (remaining > 0) { setLeft(Math.ceil(remaining / 1000)); return }
      leaving = true
      // Only this browser; the person stays signed in elsewhere
      const { error } = await supabase.auth.signOut({ scope: 'local' })
      if (error) {
        // Offline or a server error: supabase-js keeps the session, so remove it from this browser ourselves
        try { Object.keys(localStorage).filter(k => /^sb-.+-auth-token/.test(k)).forEach(k => localStorage.removeItem(k)) } catch { /* storage unavailable */ }
      }
      window.location.assign('/login?idle=1')
    }

    let last = 0
    function active() {
      const now = Date.now()
      if (now - last < 2000) return
      // Coming back after the time is up doesn't count as staying active
      if (!exempt && read() && now - read() > limit) { check(); return }
      last = now
      stamp(); setLeft(null)
    }

    check()
    const timer = setInterval(check, 1000)
    const events = ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart'] as const
    events.forEach(e => window.addEventListener(e, active, { passive: true }))
    document.addEventListener('visibilitychange', check)
    return () => {
      clearInterval(timer)
      events.forEach(e => window.removeEventListener(e, active))
      document.removeEventListener('visibilitychange', check)
    }
  }, [path])

  if (left === null) return null
  return (
    <div role="alert" style={{ position: 'fixed', left: '50%', bottom: 24, transform: 'translateX(-50%)', zIndex: 1000, width: 'calc(100% - 40px)', maxWidth: 420, boxSizing: 'border-box', background: '#543c2d', color: '#fff', borderRadius: 14, padding: '16px 20px', boxShadow: '0 8px 30px rgba(0,0,0,0.4)', textAlign: 'center', fontFamily: 'Cooper Light, system-ui, sans-serif', fontSize: 16 }}>
      Still there? Signing out in {left} second{left === 1 ? '' : 's'}.
      <button onClick={() => { stamp(); setLeft(null) }} style={{ display: 'block', margin: '10px auto 0', background: '#ffcb1f', color: '#3d3229', border: 'none', borderRadius: 10, padding: '10px 20px', fontSize: 15, fontFamily: 'Cooper Black, serif', cursor: 'pointer' }}>I&rsquo;m here</button>
    </div>
  )
}
