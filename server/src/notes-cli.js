// Read notes from the terminal:
//   npm run notes                 list every note
//   npm run notes delete <id>     delete it for good
import 'dotenv/config'
import mongoose from 'mongoose'
import Note from './Note.js'

const [action = 'list', id] = process.argv.slice(2)

async function run() {
  if (action === 'list') {
    const notes = await Note.find().sort({ createdAt: -1 }).lean()
    if (!notes.length) return console.log('No notes yet.')
    for (const note of notes) {
      console.log(`${note._id}  ${note.createdAt.toLocaleString()}`)
      console.log(`  ${note.name}${note.email ? ` <${note.email}>` : ''}: ${note.message}\n`)
    }
    return
  }

  if (action !== 'delete') throw new Error(`Unknown action: ${action}`)
  if (!mongoose.isValidObjectId(id)) throw new Error('Give the id of a note, as the list shows it.')
  const note = await Note.findById(id)
  if (!note) throw new Error('No note has that id.')

  await note.deleteOne()
  console.log('Deleted.')
}

try {
  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 })
  await run()
} catch (err) {
  console.error(err.message)
  process.exitCode = 1
} finally {
  await mongoose.disconnect()
}
