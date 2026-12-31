import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'

// Sends Jennie and David a Slack DM when a new shift note is saved.
// Says that a note is in and links to it; the contents stay in DomeZapp.
// Needs SLACK_BOT_TOKEN (a Slack app with the chat:write scope) in Vercel.
const RECIPIENTS = [
  { name: 'Jennie', slackId: 'U099A6BK1CZ' },
  { name: 'David', slackId: 'U098UEAAU82' },
]

export async function POST(req: Request) {
  const token = process.env.SLACK_BOT_TOKEN
  if (!token) return NextResponse.json({ error: 'SLACK_BOT_TOKEN is not set' }, { status: 503 })

  const authorization = req.headers.get('authorization') || ''
  const { id } = await req.json().catch(() => ({ id: null }))
  if (!authorization.startsWith('Bearer ') || typeof id !== 'string') {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  }

  // Read as the signed-in person, so the database decides whether they can see this note
  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    global: { headers: { Authorization: authorization } },
    auth: { persistSession: false, autoRefreshToken: false },
  })
  const { data: note } = await supabase.from('shift_notes')
    .select('shift, shift_date, lead_name, drawers_balanced').eq('id', id).single()
  if (!note) return NextResponse.json({ error: 'Note not found' }, { status: 404 })
  const { data: actions } = await supabase.from('shift_note_actions').select('id').eq('note_id', id)

  const day = new Date(note.shift_date + 'T12:00:00Z').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' })
  const kind = ({ Open: 'Opening', Mid: 'Mid-shift', Close: 'Closing' } as Record<string, string>)[note.shift] || note.shift
  const count = actions?.length || 0
  const flags = [
    count > 0 && `${count} action item${count === 1 ? '' : 's'}`,
    !note.drawers_balanced && 'cash drawer off',
  ].filter(Boolean).join(' · ')
  // Slack treats &, < and > as markup
  const lead = String(note.lead_name).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const site = req.headers.get('origin') || new URL(req.url).origin
  const text = `*${kind} note is in* from ${lead} (${day})${flags ? `\n${flags}` : ''}\n<${site}/shift-notes|Read it in DomeZapp>`

  const failed: string[] = []
  await Promise.all(RECIPIENTS.map(async ({ name, slackId }) => {
    try {
      const res = await fetch('https://slack.com/api/chat.postMessage', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({ channel: slackId, text, unfurl_links: false }),
        signal: AbortSignal.timeout(8000),
      })
      const body = await res.json()
      if (!body.ok) throw new Error(body.error || `HTTP ${res.status}`)
    } catch (e: any) {
      console.error(`Shift note Slack message to ${name} failed:`, e.message)
      failed.push(name)
    }
  }))
  return NextResponse.json({ failed }, { status: failed.length ? 502 : 200 })
}
