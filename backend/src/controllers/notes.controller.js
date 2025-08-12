import { Notes } from '../models/notes.model.js'
export const getNotes = async (_, res) => {
  try {
    const notes = await Notes.find().sort({ createdAt: -1 })
    res.status(200).json(notes)
  } catch (err) {
    console.error('Error fetching notes:', err)
    res.status(500).json({ error: 'Error fetching notes' })
  }
}

export const getNoteById = async (req, res) => {
  try {
    const { id } = req.params
    const note = await Notes.findOne({ id })
    if (!note) {
      return res.status(404).json({ error: 'Note not found' })
    }
    res.status(200).json(note)
  } catch (error) {
    console.error('Error fetching note by ID:', error)
    res.status(500).json({ error: 'Error fetching note by ID' })
  }
}
export const createNote = async (req, res) => {
  try {
    const { title, content } = req.body

    // Validate input
    if (!title || !content) {
      return res
        .status(400)
        .json({ error: 'Title and content are required' })
    }
    const totalNotes = await Notes.countDocuments()
    const newId = totalNotes + 1
    const note = new Notes({
      id: newId,
      title,
      content
    })
    await note.save()

    res.status(201).json(note)
  } catch (error) {
    console.error('Error creating note:', error)
    res.status(500).json({ error: 'Error creating note' })
  }
}

export const updateNote = async (req, res) => {
  try {
    const { id } = req.params
    const { title, content } = req.body
    const note = await Notes.findOneAndUpdate(
      { id },
      { title, content },
      { new: true }
    )
    if (!note) {
      return res.status(404).json({ error: 'Note not found' })
    }
    res.status(200).json(note)
  } catch (error) {
    console.error('Error updating note:', error)
    res.status(500).json({ error: 'Error updating note' })
  }
}

export const deleteNote = async (req, res) => {
  try {
    const { id } = req.params
    const note = await Notes.findOneAndDelete({ id })
    if (!note) {
      return res.status(404).json({ error: 'Note not found' })
    }
    res.status(200).json({ message: 'Note deleted successfully' })
  } catch (error) {
    console.error('Error deleting note:', error)
    res.status(500).json({ error: 'Error deleting note' })
  }
}

// delete all notes
export const deleteAllNotes = async (_, res) => {
  try {
    await Notes.deleteMany({})
    res.status(200).json({ message: 'All notes deleted successfully' })
  } catch (error) {
    console.error('Error deleting all notes:', error)
    res.status(500).json({ error: 'Error deleting all notes' })
  }
}
