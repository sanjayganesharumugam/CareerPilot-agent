import { useEffect, useState } from 'react'

// Counts smoothly from the current number to the new one.
function useCountUp(target, ms = 900) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setValue(target); return }
    let frame
    const from = value
    const start = performance.now()
    const tick = (now) => {
      const p = Math.min((now - start) / ms, 1)
      setValue(Math.round(from + (target - from) * (1 - (1 - p) ** 3)))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target]) // eslint-disable-line react-hooks/exhaustive-deps
  return value
}

export default function ScoreDial({ score, size = 132 }) {
  const shown = useCountUp(score)
  return (
    <div className="dial" style={{ width: size, height: size }} role="img" aria-label={`Sample match score ${score} out of 100`}>
      <svg viewBox="0 0 120 120">
        <circle className="dial-track" cx="60" cy="60" r="50" />
        <circle className="dial-value" cx="60" cy="60" r="50" pathLength="100" strokeDasharray={`${shown} 100`} />
      </svg>
      <div className="dial-text"><strong>{shown}</strong><span>match</span></div>
    </div>
  )
}
