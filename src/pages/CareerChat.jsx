import { MarkdownContent, unwrap } from '../components/ReportRenderer.jsx'

import { useState } from 'react'
import { MessageCircle, Send, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

const API_URL = 'http://localhost:5678/webhook-test/careerpilot/career-chat'

export default function CareerChat() {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSend = async () => {
    if (!message.trim() || loading) return

    const userMessage = message.trim()

    setMessages((previous) => [
      ...previous,
      { role: 'user', content: userMessage }
    ])
    setMessage('')
    setLoading(true)
    setError('')

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          chatInput: userMessage
        })
      })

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

      const answer = unwrap(data)

      setMessages((previous) => [
        ...previous,
        { role: 'assistant', content: answer }
      ])
    } catch (err) {
      setError(err.message || 'Unable to connect to CareerPilot AI.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page">
      <section className="card resume-analyzer">
        <span className="tile-icon">
          <MessageCircle size={30} />
        </span>

        <h1>CareerPilot AI Chat</h1>

        <p>
          Ask CareerPilot about resumes, job descriptions,
          interview preparation and career guidance.
        </p>

        <div className="resume-result">
          {messages.length === 0 && (
            <p>Start a conversation with CareerPilot AI.</p>
          )}

          {messages.map((item, index) => (
            <div key={index}>
              <strong>
                {item.role === 'user' ? 'You' : 'CareerPilot AI'}
              </strong>
              <div className={item.role === 'user' ? 'chat-message-text' : 'chat-markdown'}>{item.role === 'user' ? item.content : <MarkdownContent source={item.content} />}</div>
            </div>
          ))}

          {loading && <p>CareerPilot is thinking...</p>}
        </div>

        <textarea
          className="resume-text-area"
          rows={4}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Ask your career-related question..."
          disabled={loading}
        />

        <button
          type="button"
          className="btn btn-primary resume-analyze-button"
          disabled={!message.trim() || loading}
          onClick={handleSend}
        >
          <Send size={18} />
          {loading ? 'Sending...' : 'Send Message'}
        </button>

        {error && (
          <div role="alert" className="resume-error">
            <strong>Message failed</strong>
            <p>{error}</p>
          </div>
        )}

        <p>
          <Link to="/dashboard">
            <ArrowLeft size={16} /> Back to Dashboard
          </Link>
        </p>
      </section>
    </div>
  )
}
