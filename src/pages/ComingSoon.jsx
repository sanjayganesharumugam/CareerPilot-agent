import { Link } from 'react-router-dom'

export default function ComingSoon({ tool }) {
  const Icon = tool.icon
  return (
    <section className="card soon">
      <span className="tile-icon float"><Icon size={34} /></span>
      <h1>{tool.name}</h1>
      <p>{tool.summary}</p>
      <p>This page is not built yet. It comes in the next phase.</p>
      <Link to="/dashboard" className="btn btn-primary">Back to dashboard</Link>
    </section>
  )
}
