import { PenSquareIcon, Trash2Icon } from 'lucide-react'
import { Link } from 'react-router'
import { formatDate } from '../lib/utils.js'
import { api } from '../lib/axios.js'
import toast from 'react-hot-toast'

export const NoteCard = ({ note, setNotes }) => {
  // console.log(note);

  const handleDelete = async (e, id) => {
    // console.log(id);

    e.preventDefault()
    if (!window.confirm('Are you sure you want to delete this note?')) return

    try {
      await api.delete(`/notes/${id}`)
      toast.success('Note deleted successfully!')
      setNotes(prevNotes => prevNotes.filter(note => note.id !== id))

    } catch (err) {
      // console.error(err)
      if (err.response?.status === 429) {
        toast.error('Too Many Requests 👽')
      } else {
        toast.error('Failed to delete note')
      }
    }
  }

  return (
    <div className="card bg-base-100 shadow-md hover:shadow-lg transition-all duration-200 border-t-4 border-info">
      <div className="card-body">
        <Link to={`/note/${note.id}`} className="block">
          <h2 className="card-title">{note.title}</h2>
          <p className="text-sm text-gray-500 line-clamp-3">{note.content}</p>
        </Link>

        <div className="card-actions justify-between items-center mt-4">
          <div className="badge badge-outline">
            {formatDate(new Date(note.createdAt))}
          </div>
          <div className="flex items-center gap-2">
            <div className="btn btn-ghost btn-xs">
              <PenSquareIcon className="size-4" />
            </div>
            <button
              onClick={(e) => handleDelete(e, note.id)}
              className="btn btn-ghost btn-xs text-error"
            >
              <Trash2Icon className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
