import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Compass, ShieldCheck, Target, Layers } from 'lucide-react'
import MatchDemo from '../components/MatchDemo.jsx'
import Reveal from '../components/Reveal.jsx'
import { tools } from '../data/tools.js'

const headline = ['Your', 'AI-Powered', 'Career', 'Companion']
const topics = ['Resume analysis', 'Job descriptions', 'Skill gaps', 'Technical questions', 'HR questions', 'Career advice']

const steps = [
  ['Add your resume', 'Upload a PDF or paste the text.'],
  ['Add the job', 'Paste the job description you are aiming for.'],
  ['See the gaps', 'Find matching and missing skills with the evidence behind them.'],
  ['Practise', 'Work through technical and HR questions for that role.'],
]

const benefits = [
  [ShieldCheck, 'Honest reports', 'Warnings and evidence limits stay visible. Unsupported claims are not presented as facts.'],
  [Target, 'Specific to the job', 'Advice is based on the description you paste, not on generic tips.'],
  [Layers, 'One workspace', 'Resume, job, gaps and interview practice sit side by side.'],
]

export default function Landing() {
  const [active, setActive] = useState(0)
  const tool = tools[active]
  const Icon = tool.icon

  return (
    <>
      <section className="hero">
        <div className="sky" aria-hidden="true"><span /><span /><span /></div>
        <div className="wrap hero-grid">
          <div>
            <h1>
              {headline.map((word, i) => (
                <span className="word" key={word} style={{ '--d': `${i * 110}ms` }}><span>{word}</span>{' '}</span>
              ))}
            </h1>
            <p className="lead">Check your resume, decode the job description and walk into the interview prepared.</p>
            <div className="actions">
              <Link to="/dashboard" className="btn btn-primary">Get started</Link>
              <a href="#tools" className="btn btn-ghost"><Compass size={18} />Explore features</a>
            </div>
          </div>
          <MatchDemo />
        </div>
      </section>

      <div className="ticker-wrap">
        <div className="ticker" aria-hidden="true">
          <div>{[...topics, ...topics].map((t, i) => <span key={i}>{t}<svg viewBox="0 0 32 32"><path d="M5 17l22-11-9 22-3-9z" /></svg></span>)}</div>
        </div>
      </div>

      <section id="tools" className="wrap section">
        <h2>Five tools for one goal: the job you want</h2>
        <p className="sub">Pick a tool to see what you give it and what you get back.</p>
        <div className="explorer">
          <div className="explorer-list" role="group" aria-label="Tools">
            {tools.map((t, i) => (
              <button key={t.path} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
                <t.icon size={22} />{t.name}
              </button>
            ))}
          </div>
          <article className="explorer-panel" key={tool.path}>
            <Icon className="panel-watermark" aria-hidden="true" />
            <h3>{tool.name}</h3>
            <p>{tool.summary}</p>
            <dl>
              <div><dt>You give</dt><dd>{tool.input}</dd></div>
              <div><dt>You get</dt><dd><ul>{tool.output.map((o) => <li key={o}>{o}</li>)}</ul></dd></div>
            </dl>
            <Link to={tool.path} className="btn btn-primary">Open {tool.name}</Link>
          </article>
        </div>
      </section>

      <section id="how" className="wrap section">
        <h2>How it works</h2>
        <Reveal as="ol" className="route">
          {steps.map(([title, text], i) => (
            <li key={title} style={{ '--d': `${i * 350}ms` }}>
              <span className="stop">{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </Reveal>
      </section>

      <section id="benefits" className="wrap section">
        <h2>Why use CareerPilot</h2>
        <Reveal className="benefits">
          {benefits.map(([BIcon, title, text], i) => (
            <div key={title} style={{ '--d': `${i * 120}ms` }}>
              <BIcon size={30} /><h3>{title}</h3><p>{text}</p>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="wrap">
        <Reveal className="cta">
          <svg className="cta-path" viewBox="0 0 600 200" aria-hidden="true">
            <path pathLength="1" d="M-20 180 C 140 200, 200 40, 340 90 S 500 120, 590 20" />
          </svg>
          <h2>Start with your next application</h2>
          <p>Open the dashboard and choose a tool.</p>
          <Link to="/dashboard" className="btn btn-primary">Get started</Link>
        </Reveal>
      </section>
    </>
  )
}
