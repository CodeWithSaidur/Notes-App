import { useState } from 'react'
import { ArrowLeftIcon } from 'lucide-react'
import { Link } from 'react-router'
import toast from 'react-hot-toast'
import { api } from '../lib/axios.js'

export const Create = () => {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    if (!title.trim() || !content.trim()) {
      toast.error('Title and content are required')
      setLoading(false)
      return
    }
    try {
      await api.post('/notes', {
        title,
        content
      })
      toast.success('Note created successfully!')
      setTitle('')
      setContent('')
    } catch (err) {
      console.error(err)
      toast.error('Failed to create note')
      if (err.response.status === 429) {
        toast.error('Too Many Requests 👽')
      }
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-base-200 via-base-300 to-base-200">
      <div className="container mx-auto p-6 max-w-2xl">
        {/* Back Button */}
        <Link to="/" className="btn btn-ghost mb-6">
          <ArrowLeftIcon className="size-5" />
          <span className="ml-2">Back</span>
        </Link>

        {/* Card */}
        <div className="card shadow-2xl bg-base-100 border border-base-300">
          <div className="card-body">
            <h2 className="card-title text-3xl font-bold mb-4 text-primary">
              Create Note
            </h2>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Title */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Title</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter note title"
                  className="input input-bordered w-full"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  required
                />
              </div>

              {/* Content */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Content</span>
                </label>
                <textarea
                  placeholder="Write your note content..."
                  className="textarea textarea-bordered w-full h-40"
                  value={content}
                  onChange={e => setContent(e.target.value)}
                  required></textarea>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="btn btn-primary w-full"
                disabled={loading}>
                {loading ? (
                  <span className="loading loading-spinner"></span>
                ) : (
                  'Create Note'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
