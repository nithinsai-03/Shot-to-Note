import api from './api'

// Upload screenshot
export const uploadScreenshot = async (formData) => {
  const response = await api.post('/notes/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return response.data
}

// Get all notes
export const getNotes = async () => {
  const response = await api.get('/notes')
  return response.data
}

// Get note details
export const getNoteDetail = async (noteId) => {
  const response = await api.get(`/notes/${noteId}`)
  return response.data
}

// Delete note
export const deleteNote = async (noteId) => {
  await api.delete(`/notes/${noteId}`)
}

// Export note as PDF
export const exportNotePDF = async (noteId) => {
  const response = await api.get(`/notes/${noteId}/export/pdf`, {
    responseType: 'blob',
  })
  return response.data
}

// Export note as text
export const exportNoteText = async (noteId) => {
  const response = await api.get(`/notes/${noteId}/export/txt`)
  return response.data
}

// Update note
export const updateNote = async (noteId, data) => {
  const response = await api.put(`/notes/${noteId}`, data)
  return response.data
}

// Create flashcard set
export const createFlashcards = async (noteId) => {
  const response = await api.post(`/notes/${noteId}/flashcards`)
  return response.data
}
