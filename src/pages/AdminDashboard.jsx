import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { adminLogin, deleteEvent, fetchEvents, setAuthToken } from '../services/api'

export default function AdminDashboard({ token, onLogin }) {
  const navigate = useNavigate()
  const [credentials, setCredentials] = useState({ username: '', password: '' })
  const [authError, setAuthError] = useState(null)
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(false)
  const [actionMessage, setActionMessage] = useState(null)

  useEffect(() => {
    if (token) {
      setAuthToken(token)
      fetchEvents().then(setEvents).catch(() => setActionMessage('Unable to load events'))
    }
  }, [token])

  const handleLogin = async (e) => {
    e.preventDefault()
    setAuthError(null)
    setLoading(true)
    try {
      const { token: authToken, username } = await adminLogin(credentials)
      onLogin(authToken, username)
      setAuthToken(authToken)
    } catch (err) {
      setAuthError('Invalid credentials')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this event?')) return
    try {
      await deleteEvent(id)
      setEvents((prev) => prev.filter((event) => event.id !== id))
      setActionMessage('Event deleted')
      setTimeout(() => setActionMessage(null), 1200)
    } catch (err) {
      setActionMessage('Failed to delete event')
    }
  }

  if (!token) {
    return (
      <div className="mx-auto max-w-md px-4 py-10">
        <div className="glass rounded-3xl p-6">
          <h1 className="text-2xl font-bold text-slate-900">Admin Login</h1>
          <p className="text-sm text-slate-600">Use the seeded admin account to continue.</p>
          <form className="mt-6 space-y-4" onSubmit={handleLogin}>
            <div>
              <label className="block text-sm font-semibold text-slate-700">Username</label>
              <input
                name="username"
                type="text"
                required
                value={credentials.username}
                onChange={(e) =>
                  setCredentials((prev) => ({ ...prev, username: e.target.value }))
                }
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                placeholder="admin"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700">Password</label>
              <input
                name="password"
                type="password"
                required
                value={credentials.password}
                onChange={(e) =>
                  setCredentials((prev) => ({ ...prev, password: e.target.value }))
                }
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                placeholder="admin123"
              />
            </div>
            <button type="submit" className="btn-primary w-full" disabled={loading}>
              {loading ? 'Signing in...' : 'Login'}
            </button>
          </form>
          {authError && <p className="mt-4 rounded-lg bg-red-50 p-3 text-red-700">{authError}</p>}
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">Admin</p>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
        </div>
        <div className="flex gap-3">
          <Link to="/admin/add" className="btn-primary">
            Add Event
          </Link>
          <Link to="/admin/registrations" className="btn-secondary">
            View Registrations
          </Link>
        </div>
      </div>

      {actionMessage && (
        <p className="mt-4 rounded-lg bg-amber-50 p-3 text-amber-700">{actionMessage}</p>
      )}

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50 text-left text-sm font-semibold text-slate-700">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Venue</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
            {events.map((event) => (
              <tr key={event.id}>
                <td className="px-4 py-3 font-semibold">{event.title}</td>
                <td className="px-4 py-3">
                  {new Date(event.date).toLocaleDateString()} {event.time}
                </td>
                <td className="px-4 py-3">{event.venue}</td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => navigate(`/admin/edit/${event.id}`)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn-primary bg-red-500 hover:bg-red-600"
                      onClick={() => handleDelete(event.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {events.length === 0 && (
              <tr>
                <td className="px-4 py-6 text-center text-slate-600" colSpan={4}>
                  No events created yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

