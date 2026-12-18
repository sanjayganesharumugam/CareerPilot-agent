
import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'

import PublicLayout from './layouts/PublicLayout.jsx'
import DashboardLayout from './layouts/DashboardLayout.jsx'

import Landing from './pages/Landing.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ComingSoon from './pages/ComingSoon.jsx'

import ResumeAnalyzer from './pages/ResumeAnalyzer.jsx'
import JDAnalyzer from './pages/JDAnalyzer.jsx'
import ResumeMatcher from './pages/ResumeMatcher.jsx'
import InterviewPrep from './pages/InterviewPrep.jsx'
import CareerChat from './pages/CareerChat.jsx'

import { tools } from './data/tools.js'

export default function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <Routes>
      {/* Public Pages */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Landing />} />
      </Route>

      {/* Dashboard and Tool Pages */}
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />

        {tools.map((tool) => (
          <Route
            key={tool.path}
            path={tool.path}
            element={
              tool.path === '/resume-analyzer' ? (
                <ResumeAnalyzer />
              ) : tool.path === '/jd-analyzer' ? (
                <JDAnalyzer />
              ) : tool.path === '/resume-matcher' ? (
                <ResumeMatcher />
              ) : tool.path === '/interview-prep' ? (
                <InterviewPrep />
              ) : tool.path === '/career-chat' ? (
                <CareerChat />
              ) : (
                <ComingSoon tool={tool} />
              )
            }
          />
        ))}
      </Route>

      {/* Fallback Page */}
      <Route path="*" element={<Landing />} />
    </Routes>
  )
}
