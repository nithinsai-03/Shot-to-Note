import { Link } from 'react-router-dom'
import { Upload, BarChart3, FileText, BookOpen } from 'lucide-react'

function HomePage() {
  return (
    <div className="min-h-[calc(100vh-80px)]" style={{ minHeight: 'calc(100vh - 80px)' }}>
      {/* Hero Section */}
      <section style={{ background: 'linear-gradient(to right, rgb(37, 99, 235), rgb(30, 58, 138))', color: 'white', padding: '80px 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 16px' }}>
          <div style={{ textAlign: 'center' }}>
            <h1 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '16px' }}>📸 Shot to Note</h1>
            <p style={{ fontSize: '20px', marginBottom: '32px' }}>
              Convert screenshots into structured, organized notes with AI-powered OCR
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
              <Link to="/login" style={{ background: 'white', color: 'rgb(37, 99, 235)', fontWeight: 'bold', padding: '12px 32px', borderRadius: '8px', textDecoration: 'none', display: 'inline-block' }}>
                Get Started
              </Link>
              <a href="#features" style={{ border: '2px solid white', color: 'white', fontWeight: 'bold', padding: '12px 32px', borderRadius: '8px', textDecoration: 'none', display: 'inline-block' }}>
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{ padding: '80px 0', background: 'rgb(249, 250, 251)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 16px' }}>
          <h2 style={{ fontSize: '36px', fontWeight: 'bold', textAlign: 'center', marginBottom: '48px' }}>Features</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '32px' }}>
            <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '24px', textAlign: 'center' }}>
              <Upload style={{ margin: '0 auto', marginBottom: '16px', color: 'rgb(37, 99, 235)', width: '40px', height: '40px' }} />
              <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '8px' }}>Easy Upload</h3>
              <p>Upload any screenshot - lecture slides, notes, articles, or textbooks</p>
            </div>
            <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '24px', textAlign: 'center' }}>
              <BarChart3 style={{ margin: '0 auto', marginBottom: '16px', color: 'rgb(16, 185, 129)', width: '40px', height: '40px' }} />
              <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '8px' }}>Smart Processing</h3>
              <p>AI converts screenshots into bullet points, summaries, and key concepts</p>
            </div>
            <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '24px', textAlign: 'center' }}>
              <FileText style={{ margin: '0 auto', marginBottom: '16px', color: 'rgb(245, 158, 11)', width: '40px', height: '40px' }} />
              <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '8px' }}>Export Options</h3>
              <p>Export your notes as PDF or text files for offline access</p>
            </div>
            <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '24px', textAlign: 'center' }}>
              <BookOpen style={{ margin: '0 auto', marginBottom: '16px', color: 'rgb(239, 68, 68)', width: '40px', height: '40px' }} />
              <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '8px' }}>Flashcards</h3>
              <p>Auto-generated flashcards for efficient learning and revision</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section style={{ padding: '80px 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 16px' }}>
          <h2 style={{ fontSize: '36px', fontWeight: 'bold', textAlign: 'center', marginBottom: '48px' }}>How It Works</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ background: 'rgb(37, 99, 235)', color: 'white', borderRadius: '50%', width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', marginBottom: '16px', fontSize: '20px', fontWeight: 'bold' }}>
                1
              </div>
              <h3 style={{ fontWeight: 'bold', marginBottom: '8px' }}>Upload</h3>
              <p style={{ color: 'rgb(107, 114, 128)' }}>Upload a screenshot containing text</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ background: 'rgb(37, 99, 235)', color: 'white', borderRadius: '50%', width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', marginBottom: '16px', fontSize: '20px', fontWeight: 'bold' }}>
                2
              </div>
              <h3 style={{ fontWeight: 'bold', marginBottom: '8px' }}>Extract</h3>
              <p style={{ color: 'rgb(107, 114, 128)' }}>Advanced OCR extracts all text</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ background: 'rgb(37, 99, 235)', color: 'white', borderRadius: '50%', width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', marginBottom: '16px', fontSize: '20px', fontWeight: 'bold' }}>
                3
              </div>
              <h3 style={{ fontWeight: 'bold', marginBottom: '8px' }}>Process</h3>
              <p style={{ color: 'rgb(107, 114, 128)' }}>AI organizes into structured notes</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ background: 'rgb(37, 99, 235)', color: 'white', borderRadius: '50%', width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', marginBottom: '16px', fontSize: '20px', fontWeight: 'bold' }}>
                4
              </div>
              <h3 style={{ fontWeight: 'bold', marginBottom: '8px' }}>Export</h3>
              <p style={{ color: 'rgb(107, 114, 128)' }}>Save, share, and study your notes</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ background: 'rgb(37, 99, 235)', color: 'white', padding: '64px 0', textAlign: 'center' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 16px' }}>
          <h2 style={{ fontSize: '30px', fontWeight: 'bold', marginBottom: '16px' }}>Ready to transform your learning?</h2>
          <Link to="/login" style={{ background: 'white', color: 'rgb(37, 99, 235)', fontWeight: 'bold', padding: '12px 32px', borderRadius: '8px', textDecoration: 'none', display: 'inline-block' }}>
            Start Now
          </Link>
        </div>
      </section>
    </div>
  )
}

export default HomePage
