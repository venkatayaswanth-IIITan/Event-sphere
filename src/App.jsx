import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import EventDetails from './pages/EventDetails'
import Register from './pages/Register'
import AdminDashboard from './pages/AdminDashboard'
import AddEvent from './pages/AddEvent'
import EditEvent from './pages/EditEvent'
import ViewRegistrations from './pages/ViewRegistrations'
import { setAuthToken } from './services/api'

function App() {
  const [token, setToken] = useState(() => localStorage.getItem('adminToken') || '')
  const [username, setUsername] = useState(() => localStorage.getItem('adminUser') || '')

  useEffect(() => {
    setAuthToken(token)
  }, [token])

  const handleLogin = (newToken, user) => {
    setToken(newToken)
    setUsername(user)
    localStorage.setItem('adminToken', newToken)
    localStorage.setItem('adminUser', user)
  }

  const handleLogout = () => {
    setToken('')
    setUsername('')
    localStorage.removeItem('adminToken')
    localStorage.removeItem('adminUser')
    setAuthToken(null)
  }

  const ProtectedRoute = useMemo(
    () => ({ children }) => (token ? children : <Navigate to="/admin" replace />),
    [token],
  )

  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col">
        <Navbar isAuthed={Boolean(token)} onLogout={handleLogout} username={username} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/events/:id" element={<EventDetails />} />
            <Route path="/register/:id" element={<Register />} />
            <Route path="/admin" element={<AdminDashboard token={token} onLogin={handleLogin} />} />
            <Route
              path="/admin/add"
              element={
                <ProtectedRoute>
                  <AddEvent />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/edit/:id"
              element={
                <ProtectedRoute>
                  <EditEvent />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/registrations"
              element={
                <ProtectedRoute>
                  <ViewRegistrations />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
