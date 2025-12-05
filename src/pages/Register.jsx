import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { registerForEvent } from '../services/api'

export default function Register() {
  const { id } = useParams()
  const numericId = Number(id)
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [status, setStatus] = useState(null)
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (Number.isNaN(numericId) || numericId >= 10000) {
      setError('Backend is offline or event is not synced. Please start the server and retry.')
      return
    }

    setSubmitting(true)
    setError(null)
    setStatus(null)
    try {
      await registerForEvent({ ...form, eventId: numericId })
      setStatus('Registration successful!')
      setForm({ name: '', email: '', phone: '' })
      setTimeout(() => navigate('/'), 1200)
    } catch (err) {
      setError('Unable to submit registration. Please ensure the event exists and the API is reachable.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <div className="glass rounded-3xl p-6">
        <h1 className="text-2xl font-bold text-slate-900">Register for the event</h1>
        <p className="mt-1 text-sm text-slate-600">Provide your details to confirm a spot.</p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-semibold text-slate-700">Name</label>
            <input
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              placeholder="Your full name"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700">Email</label>
            <input
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700">Phone</label>
            <input
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              placeholder="+91..."
            />
          </div>
          <button type="submit" className="btn-primary w-full" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Confirm registration'}
          </button>
        </form>

        {status && <p className="mt-4 rounded-lg bg-green-50 p-3 text-green-700">{status}</p>}
        {error && <p className="mt-4 rounded-lg bg-red-50 p-3 text-red-700">{error}</p>}
      </div>
    </div>
  )
}

