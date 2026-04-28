import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { uploadScreenshot } from '../services/noteService'
import { toast } from 'react-toastify'
import { Upload, X } from 'lucide-react'

function UploadPage() {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const fileInputRef = useRef(null)
  const navigate = useNavigate()

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      if (selectedFile.size > 10 * 1024 * 1024) {
        toast.error('File size must be less than 10MB')
        return
      }
      setFile(selectedFile)
      const reader = new FileReader()
      reader.onload = (e) => {
        setPreview(e.target.result)
      }
      reader.readAsDataURL(selectedFile)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    const droppedFile = e.dataTransfer.files?.[0]
    if (droppedFile) {
      setFile(droppedFile)
      const reader = new FileReader()
      reader.onload = (e) => {
        setPreview(e.target.result)
      }
      reader.readAsDataURL(droppedFile)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!file) {
      toast.error('Please select an image')
      return
    }

    setLoading(true)
    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await uploadScreenshot(formData)
      toast.success('Screenshot uploaded successfully!')
      navigate(`/notes/${response.id}`)
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Upload failed')
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setFile(null)
    setPreview(null)
    fileInputRef.current.value = ''
  }

  return (
    <div className="container py-8">
      <h1 className="text-4xl font-bold mb-8">Upload Screenshot</h1>

      <form onSubmit={handleSubmit} className="card max-w-2xl">
        {/* Drop Zone */}
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition"
        >
          {preview ? (
            <div className="space-y-4">
              <img src={preview} alt="Preview" className="max-h-80 mx-auto rounded-lg" />
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex items-center gap-2 text-red-600 hover:text-red-700"
              >
                <X size={20} />
                Clear
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <Upload size={48} className="mx-auto text-gray-400" />
              <div>
                <p className="text-lg font-medium">Drag and drop your image here</p>
                <p className="text-gray-500">or click to select</p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="btn-primary"
              >
                Select Image
              </button>
            </div>
          )}
        </div>

        {/* File Info */}
        {file && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600">
              <strong>File:</strong> {file.name}
            </p>
            <p className="text-sm text-gray-600">
              <strong>Size:</strong> {(file.size / 1024).toFixed(2)} KB
            </p>
          </div>
        )}

        {/* Submit Button */}
        <div className="mt-6">
          <button
            type="submit"
            disabled={!file || loading}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Processing...' : 'Process Screenshot'}
          </button>
        </div>
      </form>

      {/* Tips */}
      <div className="mt-8 card">
        <h3 className="text-xl font-bold mb-4">Tips for best results:</h3>
        <ul className="list-disc list-inside space-y-2 text-gray-600">
          <li>Ensure the screenshot has clear, readable text</li>
          <li>Good lighting and contrast help with OCR accuracy</li>
          <li>Supported formats: JPG, PNG, WebP, BMP, TIFF</li>
          <li>Maximum file size: 10MB</li>
        </ul>
      </div>
    </div>
  )
}

export default UploadPage
