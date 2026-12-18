import { Link } from 'react-router-dom'
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react'
import { tools } from '../data/tools.js'

export default function Dashboard() {
  const featureTools = tools.filter((tool) => tool.path !== '/career-chat')
  return <>
    <header className="welcome dashboard-welcome">
      <span className="eyebrow"><Sparkles size={15} /> YOUR CAREER WORKSPACE</span>
      <h1>Welcome to CareerPilot</h1>
      <p>Everything you need to analyze your resume, understand job opportunities and prepare for interviews.</p>
    </header>
    <section className="dashboard-assistant card">
      <div className="assistant-icon"><MessageCircle size={26} /></div>
      <div className="assistant-copy"><span className="eyebrow">CAREERPILOT AI ASSISTANT</span><h2>Need career guidance?</h2><p>Ask questions about resumes, job descriptions, skills, interviews and your next career move.</p></div>
      <Link className="btn btn-primary assistant-link" to="/career-chat">Start a conversation <ArrowRight size={17}/></Link>
    </section>
    <div className="dashboard-section-heading"><div><span className="eyebrow">YOUR TOOLS</span><h2>Choose where to start</h2></div><p>Use a tool to get a focused, AI-generated report.</p></div>
    <div className="tool-grid dashboard-tool-grid">
      {featureTools.map((tool, index) => <Link key={tool.path} to={tool.path} className="tool-tile" style={{'--d': `${index * 70}ms`}}>
        <span className="tile-icon"><tool.icon size={24}/></span><h3>{tool.name}</h3><p>{tool.summary}</p><span className="tool-open">Open tool <ArrowRight size={16}/></span>
      </Link>)}
    </div>
  </>
}
