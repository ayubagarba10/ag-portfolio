'use client'

import { useState, useId } from 'react'
import { Send, Check } from 'lucide-react'

export default function ContactForm() {
  const [senderName, setSenderName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [message, setMessage] = useState('')
  const [topic, setTopic] = useState('')
  const [website, setWebsite] = useState('') // hidden trap field: people leave it empty, form-filling bots do not
  const uid = useId()
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sender_name: senderName, sender_email: senderEmail, message: topic ? `[${topic}]\n\n${message}` : message, website }),
      })
      const data = await res.json()
      if (!res.ok || data.error) {
        setError(data.error || 'Something went wrong. Please try again.')
        return
      }
      setSubmitted(true)
    } catch {
      setError('Network error. Please check your connection and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
          style={{
            background: 'rgba(184,230,0,0.08)',
            border: '1px solid rgba(184,230,0,0.2)',
          }}
        >
          <Check className="w-5 h-5" style={{ color: '#B8E600' }} />
        </div>
        <p className="font-medium mb-1" style={{ color: 'var(--color-text-primary)' }}>Message sent!</p>
        <p className="text-sm" style={{ color: '#A3A89E' }}>Thanks for reaching out. I'll get back to you soon.</p>
      </div>
    )
  }

  const inputClass = "w-full rounded-xl px-4 py-3 text-base focus:outline-none min-h-[44px]"
  const inputStyle = {
    background: 'var(--color-surface)',
    border: '1px solid rgba(255,255,255,0.1)',
    color: 'var(--color-text-primary)',
  }

  return (
    <form onSubmit={handleSubmit} className="relative space-y-4 max-w-lg">
      <div>
        <label htmlFor={`${uid}-topic`} className="text-sm mb-1.5 block" style={{ color: '#A3A89E' }}>What can I help with?</label>
        <select
          id={`${uid}-topic`}
          value={topic}
          onChange={e => setTopic(e.target.value)}
          className={inputClass}
          style={inputStyle}
        >
          <option value="">Choose one (optional)</option>
          <option value="Automation project">Automation project</option>
          <option value="Full-time role">Full-time role</option>
          <option value="Freelance work">Freelance work</option>
          <option value="Something else">Something else</option>
        </select>
      </div>
      <div>
        <label htmlFor={`${uid}-name`} className="text-sm mb-1.5 block" style={{ color: '#A3A89E' }}>Your name</label>
        <input
          id={`${uid}-name`}
          autoComplete="name"
          type="text"
          value={senderName}
          onChange={e => setSenderName(e.target.value)}
          required
          placeholder="Jane Smith"
          className={inputClass}
          style={inputStyle}
          onFocus={e => { e.currentTarget.style.borderColor = '#B8E600'; e.currentTarget.style.boxShadow = '0 0 0 2px rgba(184,230,0,0.15)' }}
          onBlur={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.boxShadow = 'none' }}
        />
      </div>
      <div>
        <label htmlFor={`${uid}-email`} className="text-sm mb-1.5 block" style={{ color: '#A3A89E' }}>Your email</label>
        <input
          id={`${uid}-email`}
          type="email"
          inputMode="email"
          autoComplete="email"
          value={senderEmail}
          onChange={e => setSenderEmail(e.target.value)}
          required
          placeholder="jane@example.com"
          className={inputClass}
          style={inputStyle}
          onFocus={e => { e.currentTarget.style.borderColor = '#B8E600'; e.currentTarget.style.boxShadow = '0 0 0 2px rgba(184,230,0,0.15)' }}
          onBlur={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.boxShadow = 'none' }}
        />
      </div>
      <div>
        <label htmlFor={`${uid}-message`} className="text-sm mb-1.5 block" style={{ color: '#A3A89E' }}>Message</label>
        <textarea
          id={`${uid}-message`}
          value={message}
          onChange={e => setMessage(e.target.value)}
          required
          rows={5}
          placeholder="What's on your mind?"
          className="w-full rounded-xl px-4 py-3 text-base focus:outline-none resize-none"
          style={inputStyle}
          onFocus={e => { e.currentTarget.style.borderColor = '#B8E600'; e.currentTarget.style.boxShadow = '0 0 0 2px rgba(184,230,0,0.15)' }}
          onBlur={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.boxShadow = 'none' }}
        />
      </div>

      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Leave this empty<input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={e => setWebsite(e.target.value)} /></label>
      </div>

      {error && (
        <p className="text-sm" style={{ color: '#F87171' }}>{error}</p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="btn-primary flex items-center justify-center gap-2 w-full sm:w-auto disabled:opacity-50"
      >
        <Send className="w-4 h-4" />
        {submitting ? 'Sending…' : 'Send message'}
      </button>
    </form>
  )
}
