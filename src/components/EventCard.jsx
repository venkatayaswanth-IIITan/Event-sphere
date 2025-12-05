import { Link } from 'react-router-dom'

export default function EventCard({ event }) {
  const isFallback = event.isFallback
  return (
    <div className="glass rounded-2xl p-5 transition hover:-translate-y-1 hover:shadow-xl">
      <div className="mb-3 flex items-start justify-between gap-3">
        <h3 className="text-lg font-bold text-slate-900">{event.title}</h3>
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          {new Date(event.date).toLocaleDateString()}
        </span>
      </div>
      <p className="text-sm text-slate-600 line-clamp-3">{event.description}</p>
      <div className="mt-4 flex items-center gap-2 text-sm text-slate-700">
        <span className="rounded-md bg-slate-100 px-3 py-1">{event.venue}</span>
        <span className="rounded-md bg-slate-100 px-3 py-1">{event.time}</span>
      </div>
      <div className="mt-5 flex items-center gap-3">
        <Link to={`/events/${event.id}`} className="btn-secondary">
          View Details
        </Link>
        {isFallback ? (
          <button
            type="button"
            disabled
            className="btn-primary cursor-not-allowed bg-slate-400 hover:bg-slate-400"
            title="Start the backend to enable registrations"
          >
            Register (backend offline)
          </button>
        ) : (
          <Link to={`/register/${event.id}`} className="btn-primary">
            Register
          </Link>
        )}
      </div>
    </div>
  )
}

