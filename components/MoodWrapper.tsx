'use client'

import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { supabase } from '@/lib/supabase'
import { MOODS, DEFAULT_MOOD, moodBackground, type MoodKey } from '@/lib/moods'

export default function MoodWrapper({ children }: { children: ReactNode }) {
  const [mood, setMood] = useState(MOODS[DEFAULT_MOOD])

  useEffect(() => {
    async function loadMood() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const { data: member } = await supabase.from('team').select('current_mood').eq('email', user.email).single()
      if (member?.current_mood && MOODS[member.current_mood as MoodKey]) {
        setMood(MOODS[member.current_mood as MoodKey])
      }
    }
    loadMood()
  }, [])

  return (
    <div style={{
      minHeight: '100vh',
      fontFamily: 'Cooper Light, system-ui, sans-serif',
      // For text that sits directly on the background instead of on a card
      '--theme-text': mood.textColor,
    } as CSSProperties}>
      <div className="mm-bg" style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', ...moodBackground(mood) }} />
      <div style={{ position: 'relative', zIndex: 1 }}>
        {children}
      </div>
    </div>
  )
}
