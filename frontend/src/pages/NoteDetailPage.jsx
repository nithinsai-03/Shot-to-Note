import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getNoteDetail, exportNotePDF, exportNoteText, updateNote, deleteNote, createFlashcards } from '../services/noteService'
import { toast } from 'react-toastify'
import { Download, FileText, Trash2, BookOpen } from 'lucide-react'

function NoteDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [note, setNote] = useState(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState('')

  useEffect(() => {
    fetchNoteDetail()
  }, [id])

  const fetchNoteDetail = async () => {
    try {
      const data = await getNoteDetail(id)
      setNote(data)
      setTitle(data.title || 'Untitled')
    } catch (error) {
      toast.error('Failed to load note')
      navigate('/notes')
    } finally {
      setLoading(false)
    }
  }

  const handleSaveTitle = async () => {
    try {
      await updateNote(id, { title })
      setEditing(false)
      toast.success('Title updated')
    } catch (error) {
      toast.error('Failed to update title')
    }
  }

  const handleExportPDF = async () => {
    try {
      const pdfBlob = await exportNotePDF(id)
      const url = window.URL.createObjectURL(pdfBlob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${title || 'note'}.pdf`
      a.click()
      toast.success('PDF exported successfully')
    } catch (error) {
      toast.error('Failed to export PDF')
    }
  }

  const handleExportText = async () => {
    try {
      const data = await exportNoteText(id)
      const blob = new Blob([data.text], { type: 'text/plain' })
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${title || 'note'}.txt`
      a.click()
      toast.success('Text file exported successfully')
    } catch (error) {
      toast.error('Failed to export text')
    }
  }

  const handleCreateFlashcards = async () => {
    try {
      await createFlashcards(id)
      toast.success('Flashcards created! Check your notes list.')
    } catch (error) {
      toast.error('Failed to create flashcards')
    }
  }

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await deleteNote(id)
        toast.success('Note deleted')
        navigate('/notes')
      } catch (error) {
        toast.error('Failed to delete note')
      }
    }
  }

  if (loading) {
    return <div className="container py-8">Loading...</div>
  }

  if (!note) {
    return <div className="container py-8">Note not found</div>
  }

  return (
    <div className="container py-8">
      {/* Header */}
      <div className="card mb-8">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            {editing ? (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="input-field flex-1"
                  autoFocus
                />
                <button onClick={handleSaveTitle} className="btn-primary">
                  Save
                </button>
                <button onClick={() => setEditing(false)} className="btn-secondary">
                  Cancel
                </button>
              </div>
            ) : (
              <div>
                <h1 className="text-3xl font-bold">{title}</h1>
                <p className="text-gray-500 mt-2">
                  Created: {new Date(note.created_at).toLocaleString()}
                </p>
              </div>
            )}
          </div>
          {!editing && (
            <button onClick={() => setEditing(true)} className="btn-secondary">
              Edit Title
            </button>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleExportPDF}
            className="flex items-center gap-2 btn-primary"
          >
            <Download size={20} />
            Export PDF
          </button>
          <button
            onClick={handleExportText}
            className="flex items-center gap-2 btn-primary"
          >
            <FileText size={20} />
            Export Text
          </button>
          <button
            onClick={handleCreateFlashcards}
            className="flex items-center gap-2 btn-primary"
          >
            <BookOpen size={20} />
            Create Flashcards
          </button>
          <button
            onClick={handleDelete}
            className="flex items-center gap-2 btn-danger"
          >
            <Trash2 size={20} />
            Delete
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Original Image */}
        {note.image_path && (
          <div className="card">
            <h3 className="text-xl font-bold mb-4">Original Screenshot</h3>
            <img
              src={`${import.meta.env.VITE_API_BASE_URL}${note.image_path}`}
              alt="Original screenshot"
              className="w-full rounded-lg"
            />
          </div>
        )}

        {/* Main Content */}
        <div className={note.image_path ? 'lg:col-span-2' : 'lg:col-span-3'}>
          {/* Extracted Text */}
          {note.extracted_text && (
            <div className="card mb-8">
              <h3 className="text-xl font-bold mb-4">Extracted Text</h3>
              <p className="text-gray-700 whitespace-pre-wrap">
                {note.extracted_text}
              </p>
            </div>
          )}

          {/* Bullet Points */}
          {note.bullet_points && note.bullet_points.length > 0 && (
            <div className="card mb-8">
              <h3 className="text-xl font-bold mb-4">Key Points</h3>
              <ul className="list-disc list-inside space-y-2">
                {note.bullet_points.map((point, index) => (
                  <li key={index} className="text-gray-700">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Summary */}
          {note.summary && (
            <div className="card mb-8">
              <h3 className="text-xl font-bold mb-4">Summary</h3>
              <p className="text-gray-700">{note.summary}</p>
            </div>
          )}

          {/* Key Concepts */}
          {note.key_concepts && note.key_concepts.length > 0 && (
            <div className="card">
              <h3 className="text-xl font-bold mb-4">Key Concepts</h3>
              <div className="flex flex-wrap gap-2">
                {note.key_concepts.map((concept, index) => (
                  <span
                    key={index}
                    className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                  >
                    {concept}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default NoteDetailPage
