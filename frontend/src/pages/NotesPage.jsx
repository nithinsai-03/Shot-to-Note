import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getNotes, deleteNote } from '../services/noteService'
import { toast } from 'react-toastify'
import { Trash2, Eye, Plus } from 'lucide-react'

function NotesPage() {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchNotes()
  }, [])

  const fetchNotes = async () => {
    try {
      const data = await getNotes()
      setNotes(data)
    } catch (error) {
      toast.error('Failed to load notes')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (noteId) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await deleteNote(noteId)
        setNotes(notes.filter(n => n.id !== noteId))
        toast.success('Note deleted successfully')
      } catch (error) {
        toast.error('Failed to delete note')
      }
    }
  }

  if (loading) {
    return <div className="container py-8">Loading...</div>
  }

  return (
    <div className="container py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">My Notes</h1>
        <Link to="/upload" className="btn-primary flex items-center gap-2">
          <Plus size={20} />
          New Upload
        </Link>
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-2 mb-8">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg ${
            filter === 'all'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          All
        </button>
        <button
          onClick={() => setFilter('recent')}
          className={`px-4 py-2 rounded-lg ${
            filter === 'recent'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Recent
        </button>
      </div>

      {/* Notes Grid */}
      {notes.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-500 text-lg">No notes yet</p>
          <Link to="/upload" className="btn-primary mt-4 inline-block">
            Upload your first screenshot
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map((note) => (
            <div key={note.id} className="card hover:shadow-lg transition">
              <h3 className="text-xl font-bold mb-2">{note.title || 'Untitled'}</h3>
              <p className="text-gray-500 text-sm mb-4">
                {new Date(note.created_at).toLocaleDateString()}
              </p>
              <p className="text-gray-600 line-clamp-3 mb-4">
                {note.extracted_text?.substring(0, 150)}...
              </p>
              <div className="flex gap-2">
                <Link
                  to={`/notes/${note.id}`}
                  className="flex-1 btn-primary flex items-center justify-center gap-2"
                >
                  <Eye size={18} />
                  View
                </Link>
                <button
                  onClick={() => handleDelete(note.id)}
                  className="btn-danger flex items-center gap-2"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default NotesPage
