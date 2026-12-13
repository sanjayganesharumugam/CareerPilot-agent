import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../context/ThemeContext.jsx'

export default function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const label = theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'
  return (
    <button type="button" className="icon-btn" onClick={toggle} aria-label={label} title={label}>
      <span key={theme} className="spin-in">{theme === 'light' ? <Moon size={19} /> : <Sun size={19} />}</span>
    </button>
  )
}
