import { useEffect, useState } from 'react'
import { Check, Plus } from 'lucide-react'
import ScoreDial from './ScoreDial.jsx'
import { sampleRoles } from '../data/sample.js'

export default function MatchDemo() {
  const [index, setIndex] = useState(0)
  const [auto, setAuto] = useState(true)
  const role = sampleRoles[index]

  // Cycle through roles until the visitor picks one.
  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setIndex((i) => (i + 1) % sampleRoles.length), 4200)
    return () => clearInterval(id)
  }, [auto])

  // Tilt the panel towards the mouse.
  const tilt = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--rx', `${((e.clientY - box.top) / box.height - 0.5) * -6}deg`)
    e.currentTarget.style.setProperty('--ry', `${((e.clientX - box.left) / box.width - 0.5) * 8}deg`)
  }
  const reset = (e) => {
    e.currentTarget.style.setProperty('--rx', '0deg')
    e.currentTarget.style.setProperty('--ry', '0deg')
  }

  return (
    <div className="demo" onMouseMove={tilt} onMouseLeave={reset}>
      <div className="demo-tabs" role="group" aria-label="Choose a sample job">
        {sampleRoles.map((r, i) => (
          <button key={r.id} type="button" aria-pressed={i === index}
            onClick={() => { setIndex(i); setAuto(false) }}>{r.label}</button>
        ))}
      </div>

      <div className="demo-body">
        <div className="sheet" aria-hidden="true">
          <b /><i style={{ width: '55%' }} />
          {[92, 80, 86, 64, 90, 72, 84, 58].map((w, i) => <i key={i} style={{ width: `${w}%` }} />)}
          <div className="scan" key={role.id} />
        </div>
        <ScoreDial score={role.score} />
      </div>

      <ul className="chips" key={role.id}>
        {role.skills.map(([name, has], i) => (
          <li key={name} className={has ? 'has' : 'missing'} style={{ '--d': `${i * 90}ms` }}>
            {has ? <Check size={14} /> : <Plus size={14} />}{name}
            <span className="sr-only">{has ? ' (matched)' : ' (missing)'}</span>
          </li>
        ))}
      </ul>
      <p className="note">Sample data for illustration. Solid skills match, dashed skills are missing.</p>
    </div>
  )
}
