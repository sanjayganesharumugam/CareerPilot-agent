import { Link } from 'react-router-dom'

export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label="CareerPilot home">
      <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
        <rect width="32" height="32" rx="10" fill="var(--logo-bg)" />
        <path className="logo-plane" d="M7 17l18-9-7 18-3-7z" fill="var(--coral)" />
      </svg>
      <span>CareerPilot</span>
    </Link>
  )
}
