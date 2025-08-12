import express from 'express'
import {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
  deleteAllNotes,
  getNoteById
} from '../controllers/notes.controller.js'

const router = express.Router()

router.get('/', getNotes)
router.get('/:id', getNoteById)
router.post('/', createNote)
router.put('/:id', updateNote)
router.delete('/:id', deleteNote)
router.delete('/', deleteAllNotes)

export const notesRouter = router
