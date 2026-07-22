import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => setMenuOpen(false), [location])

  const isActive = (path) => location.pathname === path

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-icon">
            <svg width="28" height="20" viewBox="0 0 28 20" fill="none">
              <circle cx="6" cy="14" r="5" stroke="currentColor" strokeWidth="2"/>
              <circle cx="22" cy="14" r="5" stroke="currentColor" strokeWidth="2"/>
              <path d="M6 14L10 4H16L22 14" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
              <path d="M16 4L18 9" stroke="currentColor" strokeWidth="2"/>
              <path d="M18 9H22" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </span>
          <span className="navbar__logo-text display-font">BikeFind</span>
        </Link>

        <div className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
          <Link to="/" className={`navbar__link ${isActive('/') ? 'navbar__link--active' : ''}`}>
            Home
          </Link>
          <Link to="/results" className={`navbar__link ${isActive('/results') ? 'navbar__link--active' : ''}`}>
            Browse
          </Link>

        </div>

        <Link to="/results" className="btn-primary navbar__cta">
          Find a Bike
        </Link>

        <button
          className={`navbar__burger ${menuOpen ? 'navbar__burger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}