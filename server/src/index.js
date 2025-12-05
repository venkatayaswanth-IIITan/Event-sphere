import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { PrismaClient } from '@prisma/client'
import { authenticate } from './middleware/auth.js'

dotenv.config()

const prisma = new PrismaClient()
const app = express()

app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 4000
const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key'

function buildToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '2h' })
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Events
app.get('/api/events', async (_req, res) => {
  try {
    const events = await prisma.event.findMany({
      orderBy: { date: 'asc' },
    })
    res.json(events)
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch events' })
  }
})

app.get('/api/events/:id', async (req, res) => {
  const id = Number(req.params.id)
  try {
    const event = await prisma.event.findUnique({
      where: { id },
      include: { registrations: true },
    })
    if (!event) {
      return res.status(404).json({ message: 'Event not found' })
    }
    res.json(event)
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch event' })
  }
})

app.post('/api/events', async (req, res) => {
  const { title, description, date, time, venue } = req.body
  if (!title || !description || !date || !time || !venue) {
    return res.status(400).json({ message: 'All fields are required' })
  }
  try {
    const newEvent = await prisma.event.create({
      data: {
        title,
        description,
        date: new Date(date),
        time,
        venue,
      },
    })
    res.status(201).json(newEvent)
  } catch (error) {
    res.status(500).json({ message: 'Failed to create event' })
  }
})

app.put('/api/events/:id', authenticate, async (req, res) => {
  const id = Number(req.params.id)
  const { title, description, date, time, venue } = req.body

  try {
    const existing = await prisma.event.findUnique({ where: { id } })
    if (!existing) {
      return res.status(404).json({ message: 'Event not found' })
    }
    const updated = await prisma.event.update({
      where: { id },
      data: {
        title: title ?? existing.title,
        description: description ?? existing.description,
        date: date ? new Date(date) : existing.date,
        time: time ?? existing.time,
        venue: venue ?? existing.venue,
      },
    })
    res.json(updated)
  } catch (error) {
    res.status(500).json({ message: 'Failed to update event' })
  }
})

app.delete('/api/events/:id', authenticate, async (req, res) => {
  const id = Number(req.params.id)
  try {
    await prisma.event.delete({ where: { id } })
    res.status(204).send()
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete event' })
  }
})

// Registrations
app.post('/api/register', async (req, res) => {
  const { name, email, phone, eventId } = req.body
  if (!name || !email || !phone || !eventId) {
    return res.status(400).json({ message: 'All fields are required' })
  }

  try {
    const event = await prisma.event.findUnique({ where: { id: Number(eventId) } })
    if (!event) {
      return res.status(404).json({ message: 'Event not found' })
    }

    const registration = await prisma.registration.create({
      data: {
        name,
        email,
        phone,
        eventId: Number(eventId),
      },
    })
    res.status(201).json(registration)
  } catch (error) {
    res.status(500).json({ message: 'Failed to register' })
  }
})

app.get('/api/registrations', authenticate, async (_req, res) => {
  try {
    const registrations = await prisma.registration.findMany({
      include: { event: true },
      orderBy: { registeredAt: 'desc' },
    })
    res.json(registrations)
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch registrations' })
  }
})

app.get('/api/registrations/:eventId', authenticate, async (req, res) => {
  const eventId = Number(req.params.eventId)
  try {
    const registrations = await prisma.registration.findMany({
      where: { eventId },
      include: { event: true },
      orderBy: { registeredAt: 'desc' },
    })
    res.json(registrations)
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch registrations' })
  }
})

// Admin auth
app.post('/api/admin/login', async (req, res) => {
  const { username, password } = req.body
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' })
  }
  try {
    const admin = await prisma.admin.findUnique({ where: { username } })
    if (!admin) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }
    const valid = await bcrypt.compare(password, admin.password)
    if (!valid) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }
    const token = buildToken({ id: admin.id, username: admin.username })
    res.json({ token, username: admin.username })
  } catch (error) {
    res.status(500).json({ message: 'Login failed' })
  }
})

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`)
})

