import mongoose from 'mongoose'

const NotesSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: [true, 'ID is required']
    },

    title: {
      type: String,
      required: [true, 'Title is required']
    },

    content: {
      type: String,
      required: [true, 'Content is required']
    }
  },
  {
    timestamps: true
  }
)

export const Notes = mongoose.model('Notes', NotesSchema)
