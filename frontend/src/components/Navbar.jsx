import { Link, useNavigate } from 'react-router-dom'
import { Menu, X, LogOut } from 'lucide-react'
import { useState } from 'react'

function Navbar({ isAuthenticated, user, onLogout }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navigate = useNavigate()

  const handleLogout = () => {
    onLogout()
    navigate('/')
  }

  return (
    <nav style={{ background: 'white', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ fontSize: '24px', fontWeight: 'bold', color: 'rgb(37, 99, 235)', textDecoration: 'none' }}>
          📸 Shot to Note
        </Link>

        {/* Desktop Menu */}
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          {!isAuthenticated ? (
            <>
              <Link to="/login" style={{ color: 'rgb(55, 65, 81)', textDecoration: 'none', hover: { color: 'rgb(37, 99, 235)' } }}>
                Login
              </Link>
              <Link to="/login" style={{ background: 'rgb(37, 99, 235)', color: 'white', fontWeight: '500', padding: '8px 16px', borderRadius: '8px', textDecoration: 'none' }}>
                Sign Up
              </Link>
            </>
          ) : (
            <>
              <Link to="/upload" style={{ color: 'rgb(55, 65, 81)', textDecoration: 'none' }}>
                Upload
              </Link>
              <Link to="/notes" style={{ color: 'rgb(55, 65, 81)', textDecoration: 'none' }}>
                My Notes
              </Link>
              <Link to="/dashboard" style={{ color: 'rgb(55, 65, 81)', textDecoration: 'none' }}>
                Dashboard
              </Link>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <span style={{ color: 'rgb(55, 65, 81)' }}>{user?.name}</span>
                <button
                  onClick={handleLogout}
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgb(220, 38, 38)', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  <LogOut size={20} />
                  Logout
                </button>
              </div>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer' }}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  )
}

export default Navbar