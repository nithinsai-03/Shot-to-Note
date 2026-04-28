import { useState, useEffect } from 'react'
import { getNotes } from '../services/noteService'
import { toast } from 'react-toastify'
import { BarChart3, FileText, Download } from 'lucide-react'

function DashboardPage() {
  const [stats, setStats] = useState({
    totalNotes: 0,
    totalUploadedToday: 0,
    textExtracted: 0,
  })
  const [recentNotes, setRecentNotes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchNotes()
  }, [])

  const fetchNotes = async () => {
    try {
      const data = await getNotes()
      setRecentNotes(data.slice(0, 5))
      setStats({
        totalNotes: data.length,
        totalUploadedToday: data.filter(n => {
          const uploadDate = new Date(n.created_at).toDateString()
          return uploadDate === new Date().toDateString()
        }).length,
        textExtracted: data.reduce((sum, note) => sum + (note.extracted_text?.length || 0), 0),
      })
    } catch (error) {
      toast.error('Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="container py-8">Loading...</div>
  }

  return (
    <div className="container py-8">
      <h1 className="text-4xl font-bold mb-8">Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600">Total Notes</p>
              <p className="text-3xl font-bold">{stats.totalNotes}</p>
            </div>
            <FileText size={40} className="text-blue-600" />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600">Uploaded Today</p>
              <p className="text-3xl font-bold">{stats.totalUploadedToday}</p>
            </div>
            <Download size={40} className="text-green-600" />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600">Characters Extracted</p>
              <p className="text-3xl font-bold">{(stats.textExtracted / 1000).toFixed(1)}K</p>
            </div>
            <BarChart3 size={40} className="text-amber-600" />
          </div>
        </div>
      </div>

      {/* Recent Notes */}
      <div className="card">
        <h2 className="text-2xl font-bold mb-4">Recent Notes</h2>
        {recentNotes.length === 0 ? (
          <p className="text-gray-500">No notes yet. Start by uploading a screenshot!</p>
        ) : (
          <div className="space-y-4">
            {recentNotes.map((note) => (
              <div key={note.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{note.title || 'Untitled Note'}</h3>
                    <p className="text-gray-600 text-sm mt-1">
                      {new Date(note.created_at).toLocaleDateString()}
                    </p>
                    <p className="text-gray-500 mt-2 line-clamp-2">
                      {note.extracted_text?.substring(0, 150)}...
                    </p>
                  </div>
                  <a
                    href={`/notes/${note.id}`}
                    className="btn-primary text-sm ml-4"
                  >
                    View
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default DashboardPage
