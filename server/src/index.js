import 'dotenv/config'
import mongoose from 'mongoose'
import { createApp } from './app.js'

const port = Number(process.env.PORT) || 5050
const uri = process.env.MONGODB_URI

mongoose.set('bufferCommands', false)

// The site still works without the database; only the notes need it. So keep trying.
async function connect() {
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 })
    console.log('MongoDB connected')
  } catch (err) {
    console.error(`MongoDB not reachable, trying again in 10 s: ${err.message}`)
    setTimeout(connect, 10_000)
  }
}

createApp().listen(port, (err) => {
  if (err) throw err
  console.log(`Server on http://localhost:${port}`)
})

if (uri) connect()
else console.error('MONGODB_URI is not set, so notes are off. Copy server/.env.example to server/.env.')
