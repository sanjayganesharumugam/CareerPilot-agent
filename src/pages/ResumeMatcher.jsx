import ReportRenderer from '../components/ReportRenderer.jsx'

import { useState } from 'react'
import { GitCompareArrows, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

const API_URL = 'http://localhost:5678/webhook-test/careerpilot/resume-matcher'

export default function ResumeMatcher() {
  const [companyName, setCompanyName] = useState('')
  const [resumeText, setResumeText] = useState('')
  const [jobDescription, setJobDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const handleAnalyze = async () => {
    if (
      !companyName.trim() ||
      !resumeText.trim() ||
      !jobDescription.trim() ||
      loading
    ) return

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
          resume_text: resumeText,
          job_description: jobDescription,
          company_name: companyName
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
      setError(err.message || 'Unable to compare resume and job description.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page">
      <section className="card resume-analyzer">
        <span className="tile-icon">
          <GitCompareArrows size={30} />
        </span>

        <h1>Resume–JD Matcher</h1>

        <p>
          Compare your resume with a job description to identify
          matching skills, gaps and overall compatibility.
        </p>

        <label htmlFor="matcher-company">Company Name</label>
        <input
          id="matcher-company"
          type="text"
          value={companyName}
          onChange={(event) => setCompanyName(event.target.value)}
          placeholder="Enter company name"
        />

        <label htmlFor="matcher-resume">Your Resume Text</label>
        <textarea
          id="matcher-resume"
          className="resume-text-area"
          rows={10}
          value={resumeText}
          onChange={(event) => setResumeText(event.target.value)}
          placeholder="Paste your complete resume here..."
        />

        <label htmlFor="matcher-jd">Job Description</label>
        <textarea
          id="matcher-jd"
          className="resume-text-area"
          rows={10}
          value={jobDescription}
          onChange={(event) => setJobDescription(event.target.value)}
          placeholder="Paste the complete job description here..."
        />

        <button
          type="button"
          className="btn btn-primary resume-analyze-button"
          disabled={
            !companyName.trim() ||
            !resumeText.trim() ||
            !jobDescription.trim() ||
            loading
          }
          onClick={handleAnalyze}
        >
          {loading ? 'Comparing Resume...' : 'Compare Resume'}
        </button>

        {error && (
          <div role="alert" className="resume-error">
            <strong>Comparison failed</strong>
            <p>{error}</p>
          </div>
        )}

        {result !== null && <ReportRenderer data={result} title="Resume Matching" />}

        <p>
          <Link to="/dashboard">
            <ArrowLeft size={16} /> Back to Dashboard
          </Link>
        </p>
      </section>
    </div>
  )
}
