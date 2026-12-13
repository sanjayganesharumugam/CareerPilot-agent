import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout.jsx'
import DashboardLayout from './layouts/DashboardLayout.jsx'
import Landing from './pages/Landing.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ComingSoon from './pages/ComingSoon.jsx'
import { tools } from './data/tools.js'

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => {
  window.scrollTo(0, 0)
}, [pathname])

  // Each <Route> connects a URL to a page. Layouts wrap the pages inside them.
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Landing />} />
      </Route>
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        {tools.map((tool) => (
          <Route key={tool.path} path={tool.path} element={<ComingSoon tool={tool} />} />
        ))}
      </Route>
      <Route path="*" element={<Landing />} />
    </Routes>
  )
}
