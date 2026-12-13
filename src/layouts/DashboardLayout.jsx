import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { LayoutDashboard } from 'lucide-react'
import Logo from '../components/Logo.jsx'
import ThemeToggle from '../components/ThemeToggle.jsx'
import { tools } from '../data/tools.js'

const links = [{ path: '/dashboard', name: 'Dashboard', icon: LayoutDashboard }, ...tools]

export default function DashboardLayout() {
  const { pathname } = useLocation()
  return (
    <div className="app">
      <aside className="sidebar">
        <Logo />
        <nav aria-label="Workspace">
          {links.map(({ path, name, icon: Icon }) => (
            <NavLink key={path} to={path}><Icon size={20} /><span>{name}</span></NavLink>
          ))}
        </nav>
      </aside>
      <div className="content">
        <div className="topbar">
          <span className="badge">Preview with sample data</span>
          <ThemeToggle />
        </div>
        {/* key replays the page-enter animation on every navigation */}
        <main className="page" key={pathname}><Outlet /></main>
      </div>
    </div>
  )
}
