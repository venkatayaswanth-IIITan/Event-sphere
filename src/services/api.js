import axios from 'axios'

const resolvedBaseUrl =
  (import.meta.env.VITE_API_URL && import.meta.env.VITE_API_URL.trim()) ||
  'http://localhost:4000/api'

const api = axios.create({
  baseURL: resolvedBaseUrl,
})

export function setAuthToken(token) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`
  } else {
    delete api.defaults.headers.common.Authorization
  }
}

export const fetchEvents = async () => {
  const { data } = await api.get('/events')
  return data
}

export const fetchEventById = async (id) => {
  const { data } = await api.get(`/events/${id}`)
  return data
}

export const createEvent = async (payload) => {
  const { data } = await api.post('/events', payload)
  return data
}

export const updateEvent = async (id, payload) => {
  const { data } = await api.put(`/events/${id}`, payload)
  return data
}

export const deleteEvent = async (id) => {
  const { data } = await api.delete(`/events/${id}`)
  return data
}

export const registerForEvent = async (payload) => {
  const { data } = await api.post('/register', payload)
  return data
}

export const adminLogin = async (credentials) => {
  const { data } = await api.post('/admin/login', credentials)
  return data
}

export const fetchRegistrations = async (eventId) => {
  const url = eventId ? `/registrations/${eventId}` : '/registrations'
  const { data } = await api.get(url)
  return data
}

