import React from 'react'

export function unwrap(value, depth = 0) {
  if (depth > 6 || value == null) return value == null ? '' : String(value)
  if (typeof value === 'string') {
    const trimmed = value.trim()
    if ((trimmed.startsWith('{') && trimmed.endsWith('}')) || (trimmed.startsWith('[') && trimmed.endsWith(']'))) {
      try { return unwrap(JSON.parse(trimmed), depth + 1) } catch { return value }
    }
    return value
  }
  if (Array.isArray(value)) return value.map((v) => unwrap(v, depth + 1)).join('\n\n')
  if (typeof value === 'object') {
    for (const key of ['text', 'content', 'output', 'response', 'answer', 'message']) {
      if (value[key] != null) return unwrap(value[key], depth + 1)
    }
    return Object.entries(value).map(([key, val]) => `**${key.replace(/_/g, ' ')}**\n${unwrap(val, depth + 1)}`).join('\n\n')
  }
  return String(value)
}

function inline(text, keyPrefix = 'i') {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\\\*\\\*[^*]+\\\*\\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith('`') && part.endsWith('`')) return <code key={`${keyPrefix}-${i}`}>{part.slice(1, -1)}</code>
    if ((part.startsWith('**') && part.endsWith('**')) || (part.startsWith('\\*\\*') && part.endsWith('\\*\\*'))) {
      const clean = part.replace(/^\\?\*\\?\*/, '').replace(/\\?\*\\?\*$/, '')
      return <strong key={`${keyPrefix}-${i}`}>{clean}</strong>
    }
    return part.replace(/\\([*_])/g, '$1')
  })
}

export function MarkdownContent({ source }) {
  const normalized = unwrap(source)
  const lines = normalized.replace(/\r/g, '').split('\n')
  const blocks = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) { i++; continue }
    if (/^```/.test(line.trim())) {
      const lang = line.trim().slice(3).trim()
      i++
      const code = []
      while (i < lines.length && !/^```/.test(lines[i].trim())) code.push(lines[i++])
      i++
      blocks.push(<pre className="report-code" key={`b-${i}`}><div className="code-language">{lang || 'Code'}</div><code>{code.join('\n')}</code></pre>)
      continue
    }
    if (/^\s*---+\s*$/.test(line)) { blocks.push(<hr key={`b-${i++}`} />); continue }
    const heading = line.match(/^\s*(#{1,4})\s+(.+)$/)
    if (heading) {
      const Tag = `h${Math.min(heading[1].length + 1, 5)}`
      blocks.push(<Tag key={`b-${i++}`} className="report-heading">{inline(heading[2])}</Tag>)
      continue
    }
    if (/^\s*\|/.test(line) && i + 1 < lines.length && /^\s*\|?\s*:?-{2,}/.test(lines[i + 1])) {
      const cells = (s) => s.trim().replace(/^\||\|$/g, '').split('|').map((x) => x.trim())
      const headers = cells(line); i += 2
      const rows = []
      while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(cells(lines[i++]))
      blocks.push(<div className="report-table-wrap" key={`b-${i}`}><table className="report-table"><thead><tr>{headers.map((h, n) => <th key={n}>{inline(h)}</th>)}</tr></thead><tbody>{rows.map((row, n) => <tr key={n}>{headers.map((_, c) => <td key={c}>{inline(row[c] || '')}</td>)}</tr>)}</tbody></table></div>)
      continue
    }
    if (/^\s*[-*+]\s+/.test(line)) {
      const items = []
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*[-*+]\s+/, ''))
      blocks.push(<ul key={`b-${i}`}>{items.map((item, n) => <li key={n}>{inline(item)}</li>)}</ul>)
      continue
    }
    if (/^\s*\d+[.)]\s+/.test(line)) {
      const items = []
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*\d+[.)]\s+/, ''))
      blocks.push(<ol key={`b-${i}`}>{items.map((item, n) => <li key={n}>{inline(item)}</li>)}</ol>)
      continue
    }
    const paragraph = [line.trim()]; i++
    while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|```|\s*[-*+]\s+|\s*\d+[.)]\s+|\s*\|)/.test(lines[i])) paragraph.push(lines[i++].trim())
    blocks.push(<p key={`b-${i}`}>{inline(paragraph.join(' '))}</p>)
  }
  return blocks
}

export default function ReportRenderer({ data, title = 'Analysis report' }) {
  const content = unwrap(data)
  const scoreMatch = content.match(/(?:overall\s+)?(?:compatibility\s+)?score\s*:?\s*(\d{1,3})\s*%/i)
  const score = scoreMatch ? Math.min(100, Number(scoreMatch[1])) : null
  return <section className="report-panel" aria-live="polite">
    <div className="report-topline"><div><span className="report-eyebrow">CAREERPILOT REPORT</span><h2>{title}</h2></div><span className="report-status">Analysis complete</span></div>
    {score !== null && <div className="report-score"><div className="report-score-ring" style={{'--score': `${score * 3.6}deg`}}><strong>{score}%</strong></div><div><strong>Overall compatibility</strong><p>Based on the resume and job description provided.</p></div></div>}
    <div className="report-content"><MarkdownContent source={content} /></div>
  </section>
}
