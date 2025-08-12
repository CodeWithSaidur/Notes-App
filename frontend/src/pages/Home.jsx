import { useState, useEffect } from 'react'
import { Navbar } from '../components/Navbar.jsx'
import { RateLimited } from '../components/RateLimited.jsx'
import toast from 'react-hot-toast'
import { Loading } from '../components/Loading.jsx'
import { NoteCard } from '../components/NoteCard.jsx'
import { api } from '../lib/axios.js'
import { Link } from 'react-router'

export const Home = () => {
  const [notes, setNotes] = useState([])
  const [isRateLimited, setIsRateLimited] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        setIsLoading(true)
        const res = await api.get('/notes')
        setNotes(res.data)
        setIsRateLimited(false)
      } catch (error) {
        console.log('Error fetching notes:')
        if (error.response?.status === 429) {
          setIsRateLimited(true)
          toast.error('Too Many Requests')
        } else {
          toast.error('Error fetching notes')
        }
      } finally {
        setIsLoading(false)
      }
    }
    fetchNotes()
  }, [])

  return (
    <div className="min-h-screen">
      <Navbar />
      {isRateLimited && <RateLimited />}
      {isLoading && <Loading />}
      {notes.length === 0 && !isRateLimited && !isLoading && (
        <div className="max-w-6xl mx-auto p-4 mt-6 text-center text-gray-500">
          <p>No notes found</p>
          <Link to={'/create'} className="btn btn-primary mt-4">Create a note</Link>
        </div>
      )}

      {notes.length > 0 && !isRateLimited && !isLoading && (
        <div className="max-w-6xl mx-auto p-4 mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {notes.map(note => (
              <NoteCard key={note.id} note={note} setNotes={setNotes} />
            ))}
          </div>
        </div>
      )}

    </div>
  )
}
