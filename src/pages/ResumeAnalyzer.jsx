import ReportRenderer from '../components/ReportRenderer.jsx'

import { useRef, useState } from 'react'
import {
  FileText,
  Upload,
  FileCheck,
  FileUp,
  X,
  ArrowLeft
} from 'lucide-react'
import { Link } from 'react-router-dom'

const API_URL = 'http://localhost:5678/webhook-test/careerpilot/resume-analyzer'

export default function ResumeAnalyzer() {
  const [inputType, setInputType] = useState('pdf')
  const [file, setFile] = useState(null)
  const [resumeText, setResumeText] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const fileInputRef = useRef(null)

  const handleFile = (selectedFile) => {
    if (!selectedFile) return

    if (selectedFile.type !== 'application/pdf') {
      alert('Please select a PDF file.')
      return
    }

    setFile(selectedFile)
    setResult(null)
    setError('')
  }

  const switchInput = (type) => {
    setInputType(type)
    setFile(null)
    setResumeText('')
    setResult(null)
    setError('')
  }

  const canAnalyze =
    inputType === 'pdf' ? Boolean(file) : resumeText.trim().length > 0

  const handleAnalyze = async () => {
    if (!canAnalyze || loading) return

    setLoading(true)
    setError('')
    setResult(null)

    try {
      let response

      if (inputType === 'pdf') {
        const formData = new FormData()
        formData.append('inputType', 'pdf')
        formData.append('resumeFile', file)

        response = await fetch(API_URL, {
          method: 'POST',
          body: formData
        })
      } else {
        response = await fetch(API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            inputType: 'text',
            resumeText: resumeText
          })
        })
      }

      const responseText = await response.text()

      if (!response.ok) {
        throw new Error(responseText || `Request failed: ${response.status}`)
      }

      let data

      try {
        data = JSON.parse(responseText)
      } catch {
        data = responseText
      }

      setResult(data)
    } catch (err) {
      setError(err.message || 'Unable to analyze resume. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page">
      <section className="card resume-analyzer">
        <span className="tile-icon">
          <FileText size={30} />
        </span>

        <h1>Resume Analyzer</h1>

        <p className="resume-description">
          Upload your PDF resume or paste your resume text to receive
          an AI-powered analysis and fact validation report.
        </p>

        <div className="resume-input-options">
          <button
            type="button"
            className={`btn ${inputType === 'pdf' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => switchInput('pdf')}
          >
            <Upload size={18} />
            Upload PDF
          </button>

          <button
            type="button"
            className={`btn ${inputType === 'text' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => switchInput('text')}
          >
            <FileCheck size={18} />
            Paste Text
          </button>
        </div>

        {inputType === 'pdf' ? (
          <div>
            <input
              ref={fileInputRef}
              id="resume-file"
              type="file"
              accept=".pdf,application/pdf"
              hidden
              onChange={(event) => handleFile(event.target.files?.[0])}
            />

            {!file ? (
              <label
                htmlFor="resume-file"
                className="resume-upload-area"
              >
                <FileUp size={42} />
                <strong>Choose your PDF resume</strong>
                <span>Click here to browse your files</span>
                <span>PDF files only</span>
              </label>
            ) : (
              <div className="resume-selected-file">
                <FileText size={20} />
                <strong>{file.name}</strong>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Remove selected file"
                  onClick={() => {
                    setFile(null)
                    fileInputRef.current.value = ''
                  }}
                >
                  <X size={18} />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div>
            <label htmlFor="resume-text">
              Paste your complete resume
            </label>
            <textarea
              id="resume-text"
              className="resume-text-area"
              rows={10}
              value={resumeText}
              onChange={(event) => setResumeText(event.target.value)}
              placeholder="Paste your complete resume here..."
            />
          </div>
        )}

        <button
          type="button"
          className="btn btn-primary resume-analyze-button"
          disabled={!canAnalyze || loading}
          onClick={handleAnalyze}
        >
          {loading ? 'Analyzing Resume...' : 'Analyze Resume'}
        </button>

        {error && (
          <div role="alert" className="resume-error">
            <strong>Analysis failed</strong>
            <p>{error}</p>
          </div>
        )}

        {result !== null && <ReportRenderer data={result} title="Resume Analysis" />}

        <p>
          <Link to="/dashboard">
            <ArrowLeft size={16} /> Back to Dashboard
          </Link>
        </p>
      </section>
    </div>
  )
}
