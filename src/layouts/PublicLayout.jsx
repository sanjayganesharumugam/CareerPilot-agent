import { useEffect, useState } from 'react'
import { Link, Outlet } from 'react-router-dom'
import Logo from '../components/Logo.jsx'
import ThemeToggle from '../components/ThemeToggle.jsx'

export default function PublicLayout() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="wrap nav-inner">
          <Logo />
          <nav aria-label="Main">
            <a href="#tools">Tools</a>
            <a href="#how">How it works</a>
            <a href="#benefits">Benefits</a>
          </nav>
          <div className="nav-actions">
            <ThemeToggle />
            <Link to="/dashboard" className="btn btn-primary btn-small">Get started</Link>
          </div>
        </div>
      </header>
      <main><Outlet /></main>
      <footer className="footer">
        <div className="wrap footer-inner">
          <Logo />
          <p>Analyse your resume, understand job descriptions and prepare for interviews.</p>
        </div>
      </footer>
    </>
  )
}
