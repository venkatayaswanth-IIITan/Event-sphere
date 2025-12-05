import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { fetchEventById, updateEvent } from '../services/api'

export default function EditEvent() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    venue: '',
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchEventById(id)
      .then((event) => {
        setForm({
          title: event.title,
          description: event.description,
          date: event.date.split('T')[0],
          time: event.time,
          venue: event.venue,
        })
      })
      .catch(() => setError('Unable to load event'))
      .finally(() => setLoading(false))
  }, [id])

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    try {
      await updateEvent(id, form)
      navigate('/admin')
    } catch (err) {
      setError('Unable to update event')
    }
  }

  if (loading) return <p className="p-6 text-slate-600">Loading...</p>

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="glass rounded-3xl p-6">
        <h1 className="text-2xl font-bold text-slate-900">Edit Event</h1>
        <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
          <div className="sm:col-span-2">
            <label className="block text-sm font-semibold text-slate-700">Title</label>
            <input
              name="title"
              required
              value={form.title}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700">Date</label>
            <input
              name="date"
              type="date"
              required
              value={form.date}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700">Time</label>
            <input
              name="time"
              type="text"
              required
              value={form.time}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-semibold text-slate-700">Venue</label>
            <input
              name="venue"
              required
              value={form.venue}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-semibold text-slate-700">Description</label>
            <textarea
              name="description"
              required
              rows={4}
              value={form.description}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
          </div>
          <div className="sm:col-span-2 flex justify-end gap-3">
            <button type="button" className="btn-secondary" onClick={() => navigate(-1)}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Save changes
            </button>
          </div>
        </form>
        {error && <p className="mt-4 rounded-lg bg-red-50 p-3 text-red-700">{error}</p>}
      </div>
    </div>
  )
}

