import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import express from 'express'
import helmet from 'helmet'
import { rateLimit } from 'express-rate-limit'
import mongoose from 'mongoose'
import Note from './Note.js'

const dist = fileURLToPath(new URL('../../client/dist', import.meta.url))

function needsDatabase(req, res, next) {
  if (mongoose.connection.readyState === 1) return next()
  res.status(503).json({ error: 'Notes are unavailable right now. Please try again later.' })
}

const noteLimit = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'That is a lot of notes. Please try again in an hour.' },
})

const text = (value) => (typeof value === 'string' ? value.trim() : '')

function readNote(body) {
  const note = {
    name: text(body?.name),
    message: text(body?.message),
    email: text(body?.email),
  }
  if (!note.name || note.name.length > 40) return { error: 'Add your name, up to 40 characters.' }
  if (!note.message || note.message.length > 280) {
    return { error: 'Write a message, up to 280 characters.' }
  }
  if (note.email && (note.email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(note.email))) {
    return { error: 'Check the email address, or leave it empty.' }
  }
  return { note }
}

export function createApp() {
  const app = express()
  app.set('trust proxy', Number(process.env.TRUST_PROXY) || 0)
  app.use(helmet({
    // Without this the page breaks when it is opened over plain http, such as on a home network.
    contentSecurityPolicy: { directives: { upgradeInsecureRequests: null } },
  }))
  app.use(express.json({ limit: '10kb' }))

  app.get('/api/health', (req, res) => {
    res.json({ ok: true, database: mongoose.connection.readyState === 1 })
  })

  app.post('/api/notes', noteLimit, needsDatabase, async (req, res) => {
    // Hidden field: people leave it empty, bots fill it in.
    if (text(req.body?.website)) return res.status(201).json({ ok: true })
    const { note, error } = readNote(req.body)
    if (error) return res.status(400).json({ error })
    await Note.create(note)
    res.status(201).json({ ok: true })
  })

  app.use('/api', (req, res) => res.status(404).json({ error: 'Not found.' }))

  if (existsSync(dist)) app.use(express.static(dist))

  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err)
    const status = err.status >= 400 && err.status < 500 ? err.status : 500
    if (status === 500) console.error(err)
    res.status(status).json({
      error: status === 500 ? 'Something went wrong. Please try again.' : 'That request could not be read.',
    })
  })

  return app
}
