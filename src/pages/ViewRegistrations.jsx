import { useEffect, useState } from 'react'
import { fetchRegistrations } from '../services/api'

export default function ViewRegistrations() {
  const [registrations, setRegistrations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchRegistrations()
      .then(setRegistrations)
      .catch(() => setError('Unable to load registrations'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="p-6 text-slate-600">Loading registrations...</p>
  if (error) return <p className="p-6 text-red-600">{error}</p>

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
            Registrations
          </p>
          <h1 className="text-3xl font-bold text-slate-900">Participants</h1>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">
          {registrations.length} total
        </span>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50 text-left text-sm font-semibold text-slate-700">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Event</th>
              <th className="px-4 py-3">Registered</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
            {registrations.map((r) => (
              <tr key={r.id}>
                <td className="px-4 py-3 font-semibold">{r.name}</td>
                <td className="px-4 py-3">{r.email}</td>
                <td className="px-4 py-3">{r.phone}</td>
                <td className="px-4 py-3">{r.event?.title ?? 'Event'}</td>
                <td className="px-4 py-3">
                  {new Date(r.registeredAt).toLocaleDateString()}{' '}
                  {new Date(r.registeredAt).toLocaleTimeString()}
                </td>
              </tr>
            ))}
            {registrations.length === 0 && (
              <tr>
                <td className="px-4 py-6 text-center text-slate-600" colSpan={5}>
                  No registrations yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

