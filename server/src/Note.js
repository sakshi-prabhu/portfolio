import mongoose from 'mongoose'

const noteSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 40 },
    message: { type: String, required: true, trim: true, maxlength: 280 },
    email: { type: String, trim: true, maxlength: 120 },
  },
  { timestamps: true },
)

export default mongoose.model('Note', noteSchema)
