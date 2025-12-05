import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchEventById } from '../services/api'

export default function EventDetails() {
  const { id } = useParams()
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchEventById(id)
      .then(setEvent)
      .catch(() => setError('Unable to load event'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <p className="p-6 text-slate-600">Loading event...</p>
  if (error) return <p className="p-6 text-red-600">{error}</p>
  if (!event) return <p className="p-6 text-slate-600">Event not found</p>

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="glass rounded-3xl p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
              {new Date(event.date).toLocaleDateString()}
            </p>
            <h1 className="mt-1 text-3xl font-bold text-slate-900">{event.title}</h1>
            <p className="mt-2 text-slate-700">{event.description}</p>
          </div>
          <div className="rounded-xl bg-slate-100 px-4 py-3 text-sm text-slate-700">
            <p className="font-semibold">Venue</p>
            <p>{event.venue}</p>
            <p className="mt-2 font-semibold">Time</p>
            <p>{event.time}</p>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to={`/register/${event.id}`} className="btn-primary">
            Register now
          </Link>
          <Link to="/" className="btn-secondary">
            Back to events
          </Link>
        </div>
      </div>
    </div>
  )
}

