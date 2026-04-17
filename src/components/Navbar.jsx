import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const isLanding = location.pathname === '/'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="main-navbar">
        <div className="container">
          <div className="navbar-inner">
            <Link to="/" className="navbar-logo" id="logo-link">
              <div className="navbar-logo-icon">⚡</div>
              ResumeAI
            </Link>

            {isLanding && (
              <div className="navbar-links">
                <a href="#features" className="navbar-link">Features</a>
                <a href="#how-it-works" className="navbar-link">How It Works</a>
                <a href="#templates" className="navbar-link">Templates</a>
              </div>
            )}

            <div className="navbar-actions">
              <Link to="/builder" className="btn btn-primary btn-sm" id="nav-cta">
                Build Resume
              </Link>
              <button
                className="mobile-menu-btn"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                id="mobile-menu-toggle"
              >
                <span /><span /><span />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {menuOpen && (
        <div className="mobile-menu" onClick={() => setMenuOpen(false)}>
          <button
            onClick={() => setMenuOpen(false)}
            style={{ position: 'absolute', top: '20px', right: '20px', color: 'white', background: 'none', border: 'none', cursor: 'pointer' }}
            aria-label="Close menu"
          >
            <X size={28} />
          </button>
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/builder" onClick={() => setMenuOpen(false)}>Builder</Link>
          <Link to="/preview" onClick={() => setMenuOpen(false)}>Preview</Link>
          <Link to="/portfolio" onClick={() => setMenuOpen(false)}>Portfolio</Link>
        </div>
      )}
    </>
  )
}
