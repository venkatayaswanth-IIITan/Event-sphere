import { Link, NavLink } from 'react-router-dom'

export default function Navbar({ isAuthed, onLogout }) {
  return (
    <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md shadow-sm border-b border-slate-200">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-xl font-bold text-indigo-600">
          EventSphere
        </Link>
        <nav className="flex items-center gap-3 text-sm font-semibold text-slate-700">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `rounded-md px-3 py-2 hover:bg-slate-100 ${isActive ? 'text-indigo-600' : ''}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/admin"
            className={({ isActive }) =>
              `rounded-md px-3 py-2 hover:bg-slate-100 ${isActive ? 'text-indigo-600' : ''}`
            }
          >
            Admin
          </NavLink>
          {isAuthed && (
            <>
              <NavLink
                to="/admin/add"
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 hover:bg-slate-100 ${isActive ? 'text-indigo-600' : ''}`
                }
              >
                Add Event
              </NavLink>
              <NavLink
                to="/admin/registrations"
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 hover:bg-slate-100 ${isActive ? 'text-indigo-600' : ''}`
                }
              >
                Registrations
              </NavLink>
              <button
                type="button"
                onClick={onLogout}
                className="ml-2 rounded-md bg-slate-200 px-3 py-2 text-slate-700 hover:bg-slate-300"
              >
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}

