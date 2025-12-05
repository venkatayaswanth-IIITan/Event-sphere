import { useEffect, useState } from 'react'
import EventCard from '../components/EventCard'
import { fetchEvents } from '../services/api'

const fallbackEvents = [
  {
    id: 10001,
    title: 'Web Development Bootcamp',
    description:
      'Learn HTML, CSS, JavaScript, and React basics to build modern responsive websites from scratch. Hands-on project at the end.',
    date: '2026-01-10T10:00:00Z',
    time: '10:00 AM - 4:00 PM',
    venue: 'IIIT Kottayam, Seminar Hall',
  },
  {
    id: 10002,
    title: 'AI & Machine Learning Workshop',
    description:
      'Introduction to machine learning models, Python libraries (NumPy, Pandas, Scikit-learn), and building a classification model live in class.',
    date: '2026-02-15T09:30:00Z',
    time: '9:30 AM - 1:00 PM',
    venue: 'Amrita Vishwa Vidyapeetham, Amritapuri Innovation Center',
  },
  {
    id: 10003,
    title: 'Cyber Security Awareness Program',
    description:
      'Learn about ethical hacking, phishing attacks, password security, and network protection.',
    date: '2026-03-22T11:00:00Z',
    time: '11:00 AM - 3:00 PM',
    venue: 'NIT Trichy, Central Computing Lab',
  },
  {
    id: 10004,
    title: 'DSA Problem Solving Contest',
    description:
      'Solve coding and data structures problems in C++ or Python. Structure includes stacks, queues, trees, dynamic programming. Prizes for top 3.',
    date: '2026-04-05T10:00:00Z',
    time: '10:00 AM - 1:00 PM',
    venue: 'IIIT Kottayam, CSE Dept',
  },
  {
    id: 10005,
    title: 'Cloud Computing with AWS',
    description:
      'Introduction to EC2, S3, IAM, server deployment, and real-time cloud architecture examples for beginners.',
    date: '2026-04-18T14:00:00Z',
    time: '2:00 PM - 6:00 PM',
    venue: 'Online (Google Meet)',
  },
]

export default function Home() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchEvents()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setEvents(data)
        } else {
          // Backend returned empty; use fallback content so the page is never blank.
          setEvents(fallbackEvents.map((ev) => ({ ...ev, isFallback: true })))
        }
      })
      .catch((err) => {
        console.error('Failed to load events', err)
        setError('Unable to load events. Check backend is running and API URL.')
        // Fallback display to keep UX alive even if API fails.
        setEvents(fallbackEvents.map((ev) => ({ ...ev, isFallback: true })))
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <section className="glass relative overflow-hidden rounded-3xl px-6 py-10">
        <div className="absolute left-6 top-6 h-16 w-16 rounded-full bg-indigo-100 blur-2xl" />
        <div className="absolute right-6 bottom-6 h-16 w-16 rounded-full bg-sky-100 blur-2xl" />
        <div className="relative flex flex-col gap-4">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Campus & Community
          </p>
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Discover upcoming events and workshops
          </h1>
          <p className="max-w-2xl text-slate-600">
            Browse events, register instantly, and get ready to learn with peers. Admins can
            manage sessions, venues, and participant registrations from one dashboard.
          </p>
        </div>
      </section>

      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">Upcoming Events</h2>
          <p className="text-sm text-slate-600">{events.length} events</p>
        </div>
        {loading && <p className="text-slate-600">Loading events...</p>}
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
            <div className="mt-2 text-xs text-red-600">
              Expected API: {import.meta.env.VITE_API_URL || 'http://localhost:4000/api'}
            </div>
          </div>
        )}
        {!loading && !error && (
          <div className="grid gap-5 sm:grid-cols-2">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
            {events.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-center text-slate-600">
                No events yet. Check back soon!
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  )
}

