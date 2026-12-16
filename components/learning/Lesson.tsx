'use client'

import type { ReactNode } from 'react'

// Renders the lightweight lesson markup used in lib/learning:
// blank line = paragraph, "- " = bullet, "1. " = numbered, "> " = callout, **bold**, *italic*.

function inline(text: string): ReactNode[] {
  const out: ReactNode[] = []
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*)/g
  let last = 0
  let m: RegExpExecArray | null
  let i = 0
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    const tok = m[0]
    if (tok.startsWith('**')) out.push(<strong key={i++} style={{ color: '#2b2118' }}>{tok.slice(2, -2)}</strong>)
    else out.push(<em key={i++}>{tok.slice(1, -1)}</em>)
    last = m.index + tok.length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

export default function Lesson({ body }: { body: string }) {
  const blocks = body.trim().split(/\n\s*\n/)
  return (
    <div style={{ fontSize: 16, lineHeight: 1.65, color: '#3d3229' }}>
      {blocks.map((block, bi) => {
        const lines = block.split('\n').map(l => l.trimEnd())
        if (lines.every(l => l.startsWith('> '))) {
          return (
            <div key={bi} style={{ background: '#fff7e0', borderLeft: '4px solid #f37029', borderRadius: 8, padding: '12px 16px', margin: '14px 0' }}>
              {inline(lines.map(l => l.slice(2)).join(' '))}
            </div>
          )
        }
        // Mixed blocks: a lead-in line followed by bullets or numbers
        const items: ReactNode[] = []
        let list: { ordered: boolean; rows: { text: string; kids: string[] }[] } | null = null
        const flush = (k: string) => {
          if (!list) return
          const L = list
          const Tag = L.ordered ? 'ol' : 'ul'
          items.push(
            <Tag key={k} style={{ margin: '8px 0 12px', paddingLeft: 22 }}>
              {L.rows.map((r, ri) => (
                <li key={ri} style={{ margin: '4px 0' }}>
                  {inline(r.text)}
                  {r.kids.length > 0 && (
                    <ul style={{ margin: '4px 0', paddingLeft: 20 }}>
                      {r.kids.map((k, ki) => <li key={ki} style={{ margin: '2px 0' }}>{inline(k)}</li>)}
                    </ul>
                  )}
                </li>
              ))}
            </Tag>
          )
          list = null
        }
        lines.forEach((line, li) => {
          const t = line.trim()
          const bullet = /^- /.test(t)
          const num = /^\d+\. /.test(t)
          const sub = /^ {2,}- /.test(line) || /^ {3,}\S/.test(line)
          if (sub && list) {
            list.rows[list.rows.length - 1].kids.push(t.replace(/^- /, ''))
          } else if (bullet || num) {
            if (!list || list.ordered !== num) { flush(`l${li}`); list = { ordered: num, rows: [] } }
            list.rows.push({ text: t.replace(/^(- |\d+\. )/, ''), kids: [] })
          } else if (t.startsWith('> ')) {
            flush(`l${li}`)
            items.push(
              <div key={`c${li}`} style={{ background: '#fff7e0', borderLeft: '4px solid #f37029', borderRadius: 8, padding: '12px 16px', margin: '14px 0' }}>
                {inline(t.slice(2))}
              </div>
            )
          } else if (t) {
            flush(`l${li}`)
            items.push(<p key={`p${li}`} style={{ margin: '0 0 10px' }}>{inline(t)}</p>)
          }
        })
        flush('end')
        return <div key={bi} style={{ marginBottom: 6 }}>{items}</div>
      })}
    </div>
  )
}
