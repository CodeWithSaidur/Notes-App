import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate, useParams } from 'react-router'
import { api } from '../lib/axios.js'
import { ArrowLeftIcon } from 'lucide-react'

export const Note = () => {
  const [note, setNote] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const navigate = useNavigate()
  const { id } = useParams()

  // Fetch the note on mount
  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await api.get(`/notes/${id}`)
        setNote(res.data)
      } catch (err) {
        console.error(err)
        toast.error('Failed to fetch note')
        navigate('/') // optional redirect
      } finally {
        setLoading(false)
      }
    }
    fetchNote()
  }, [id, navigate])

  // Handle save
  const handleSave = async () => {
    setSaving(true)
    try {
      await api.put(`/notes/${id}`, note)
      toast.success('Note updated successfully')
    } catch (err) {
      console.error(err)
      toast.error('Failed to update note')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-gray-400">
        Loading note...
      </div>
    )
  }

  if (!note) {
    return (
      <div className="flex items-center justify-center min-h-screen text-red-400">
        Note not found.
      </div>
    )
  }

  return (

    <div className="max-w-2xl mx-auto p-6 bg-gray-900 rounded-lg shadow-lg">
      <div>
        <Link to="/" className="btn btn-ghost mb-6">
          <ArrowLeftIcon className="size-5" />
          <span className="ml-2">Back </span>
        </Link>
      </div>
      <input
        type="text"
        value={note.title}
        onChange={(e) => setNote({ ...note, title: e.target.value })}
        className="w-full mb-4 p-3 text-lg font-bold bg-gray-800 border border-gray-700 rounded focus:outline-none"
      />
      <textarea
        value={note.content}
        onChange={(e) => setNote({ ...note, content: e.target.value })}
        className="w-full p-3 bg-gray-800 border border-gray-700 rounded h-64 focus:outline-none resize-none"
      />
      <div className="mt-4 flex justify-end gap-2">
        <button
          onClick={() => navigate('/')}
          className="px-4 py-2 rounded bg-gray-700 hover:bg-gray-600"
        >
          Cancel
        </button>
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-4 py-2 rounded bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save'}
        </button>
      </div>
    </div>
  )
}
