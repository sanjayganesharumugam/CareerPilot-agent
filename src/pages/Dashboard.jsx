import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Send } from 'lucide-react'
import ScoreDial from '../components/ScoreDial.jsx'
import { tools } from '../data/tools.js'
import { sampleActivity, sampleRoles } from '../data/sample.js'

const prompts = ['How do I improve my resume?', 'Which skills should I learn next?']

export default function Dashboard() {
  const [roleId, setRoleId] = useState(sampleRoles[0].id)
  const [question, setQuestion] = useState('')
  const [notice, setNotice] = useState('')
  const role = sampleRoles.find((r) => r.id === roleId)
  const missing = role.skills.filter(([, has]) => !has)

  const ask = (e) => {
    e.preventDefault()
    if (question.trim()) setNotice('Chat is not connected yet. It will use your n8n Main Controller in a later phase.')
  }

  return (
    <>
      <header className="welcome">
        <h1>Welcome to CareerPilot</h1>
        <p>Choose a tool to move forward with your career preparation.</p>
      </header>

      <div className="bento">
        <section className="card focus-card">
          <div>
            <h2>Your target role</h2>
            <label htmlFor="role">Sample role</label>
            <select id="role" value={roleId} onChange={(e) => setRoleId(e.target.value)}>
              {sampleRoles.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
            </select>
            <p>{missing.length === 1 ? '1 skill to work on:' : `${missing.length} skills to work on:`}</p>
            <ul className="chips" key={roleId}>
              {missing.map(([name], i) => <li key={name} className="missing" style={{ '--d': `${i * 80}ms` }}>{name}</li>)}
            </ul>
          </div>
          <ScoreDial score={role.score} size={168} />
        </section>

        <section className="card chat-card">
          <h2>Ask Career Chat</h2>
          <div className="prompts">
            {prompts.map((p) => <button key={p} type="button" onClick={() => setQuestion(p)}>{p}</button>)}
          </div>
          <form onSubmit={ask}>
            <label htmlFor="question" className="sr-only">Your question</label>
            <input id="question" value={question} placeholder="Type your question"
              onChange={(e) => { setQuestion(e.target.value); setNotice('') }} />
            <button type="submit" className="btn btn-primary" aria-label="Send question"><Send size={18} /></button>
          </form>
          <p className="note" role="status">{notice}</p>
        </section>
      </div>

      <h2 className="block-title">Tools</h2>
      <div className="tool-grid">
        {tools.map((t, i) => (
          <Link key={t.path} to={t.path} className="tool-tile" style={{ '--d': `${i * 70}ms` }}>
            <span className="tile-icon"><t.icon size={24} /></span>
            <h3>{t.name}</h3>
            <p>{t.summary}</p>
          </Link>
        ))}
      </div>

      <h2 className="block-title">Recent activity <span className="badge">Sample data</span></h2>
      <ul className="card activity">
        {sampleActivity.map((a) => (
          <li key={a.title}><i aria-hidden="true" /><div><strong>{a.title}</strong><span>{a.detail}</span></div><time>{a.when}</time></li>
        ))}
      </ul>
    </>
  )
}
