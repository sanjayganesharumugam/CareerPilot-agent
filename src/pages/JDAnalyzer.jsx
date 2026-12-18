import ReportRenderer from '../components/ReportRenderer.jsx'

import { useState } from 'react'
import { ScanSearch, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

const API_URL = 'http://localhost:5678/webhook-test/careerpilot/jd-analyzer'

export default function JDAnalyzer() {
  const [companyName, setCompanyName] = useState('')
  const [jobDescription, setJobDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const handleAnalyze = async () => {
    if (!companyName.trim() || !jobDescription.trim() || loading) return

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          company_name: companyName,
          job_description: jobDescription
        })
      })

      const responseText = await response.text()

      if (!response.ok) {
        throw new Error(responseText || `Request failed: ${response.status}`)
      }

      try {
        setResult(JSON.parse(responseText))
      } catch {
        setResult(responseText)
      }
    } catch (err) {
      setError(err.message || 'Unable to analyze job description.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page">
      <section className="card resume-analyzer">
        <span className="tile-icon">
          <ScanSearch size={30} />
        </span>

        <h1>JD Analyzer</h1>

        <p>
          Analyze a job description to understand its requirements,
          technical skills, responsibilities and preparation topics.
        </p>

        <label htmlFor="company-name">Company Name</label>
        <input
          id="company-name"
          type="text"
          value={companyName}
          onChange={(event) => setCompanyName(event.target.value)}
          placeholder="Enter company name"
        />

        <label htmlFor="job-description">Job Description</label>
        <textarea
          id="job-description"
          className="resume-text-area"
          rows={12}
          value={jobDescription}
          onChange={(event) => setJobDescription(event.target.value)}
          placeholder="Paste the complete job description here..."
        />

        <button
          type="button"
          className="btn btn-primary resume-analyze-button"
          disabled={!companyName.trim() || !jobDescription.trim() || loading}
          onClick={handleAnalyze}
        >
          {loading ? 'Analyzing Job Description...' : 'Analyze Job Description'}
        </button>

        {error && (
          <div role="alert" className="resume-error">
            <strong>Analysis failed</strong>
            <p>{error}</p>
          </div>
        )}

        {result !== null && <ReportRenderer data={result} title="Job Description Analysis" />}

        <p>
          <Link to="/dashboard">
            <ArrowLeft size={16} /> Back to Dashboard
          </Link>
        </p>
      </section>
    </div>
  )
}
