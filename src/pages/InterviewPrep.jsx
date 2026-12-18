import ReportRenderer from '../components/ReportRenderer.jsx'

import { useState } from 'react'
import { ClipboardList, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

const API_URL = 'http://localhost:5678/webhook-test/careerpilot/interview-prep'

export default function InterviewPrep() {
  const [companyName, setCompanyName] = useState('')
  const [resumeText, setResumeText] = useState('')
  const [jobDescription, setJobDescription] = useState('')
  const [interviewType, setInterviewType] = useState('Both')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const handleGenerate = async () => {
    if (
      !companyName.trim() ||
      !resumeText.trim() ||
      !jobDescription.trim() ||
      !interviewType ||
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
          company_name: companyName,
          interview_type: interviewType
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
      setError(err.message || 'Unable to generate interview preparation.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page">
      <section className="card resume-analyzer">
        <span className="tile-icon">
          <ClipboardList size={30} />
        </span>

        <h1>Interview Preparation</h1>

        <p>
          Generate interview questions, coding practice and preparation
          guidance based on your resume and target job.
        </p>

        <label htmlFor="interview-company">Company Name</label>
        <input
          id="interview-company"
          type="text"
          value={companyName}
          onChange={(event) => setCompanyName(event.target.value)}
          placeholder="Enter company name"
        />

        <label htmlFor="interview-resume">Your Resume Text</label>
        <textarea
          id="interview-resume"
          className="resume-text-area"
          rows={10}
          value={resumeText}
          onChange={(event) => setResumeText(event.target.value)}
          placeholder="Paste your complete resume here..."
        />

        <label htmlFor="interview-jd">Job Description</label>
        <textarea
          id="interview-jd"
          className="resume-text-area"
          rows={10}
          value={jobDescription}
          onChange={(event) => setJobDescription(event.target.value)}
          placeholder="Paste the complete job description here..."
        />

        <label htmlFor="interview-type">Interview Type</label>
        <select
          id="interview-type"
          value={interviewType}
          onChange={(event) => setInterviewType(event.target.value)}
        >
          <option value="Technical">Technical</option>
          <option value="HR">HR</option>
          <option value="Both">Both</option>
        </select>

        <button
          type="button"
          className="btn btn-primary resume-analyze-button"
          disabled={
            !companyName.trim() ||
            !resumeText.trim() ||
            !jobDescription.trim() ||
            loading
          }
          onClick={handleGenerate}
        >
          {loading ? 'Generating Preparation...' : 'Generate Interview Preparation'}
        </button>

        {error && (
          <div role="alert" className="resume-error">
            <strong>Generation failed</strong>
            <p>{error}</p>
          </div>
        )}

        {result !== null && <ReportRenderer data={result} title="Interview Preparation" />}

        <p>
          <Link to="/dashboard">
            <ArrowLeft size={16} /> Back to Dashboard
          </Link>
        </p>
      </section>
    </div>
  )
}
