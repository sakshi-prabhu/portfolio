import mongoose from 'mongoose'
import { createApp } from './app.js'

// Vercel runs this for each /api request instead of keeping index.js running.
process.env.TRUST_PROXY ??= '1'
mongoose.set('bufferCommands', false)

const app = createApp()
let connecting = null

function connect() {
  if (mongoose.connection.readyState === 1) return
  connecting ??= mongoose
    .connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 })
    .finally(() => { connecting = null })
  return connecting
}

export default async function handler(req, res) {
  try {
    if (process.env.MONGODB_URI) await connect()
  } catch (err) {
    console.error(`MongoDB not reachable: ${err.message}`)
  }
  return app(req, res)
}
