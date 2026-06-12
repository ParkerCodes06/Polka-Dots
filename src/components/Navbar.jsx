import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import translations from '../i18n'
import './Navbar.css'

const navItems = [
  { path: '/', key: 'home' },
  { path: '/about', key: 'about' },
  { path: '/classes', key: 'classes' },
  { path: '/contact', key: 'contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const t = translations['en'].nav

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand" onClick={() => setMenuOpen(false)}>
          <img src="/images/logo.png" alt="Polka-Dots Logo" className="navbar-logo" />
          <span className="navbar-brand-text">
            Polka-Dots
            <small>Daycare & Aftercare</small>
          </span>
        </Link>

        <button
          className={`hamburger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <li key={item.key}>
              <NavLink
                to={item.path}
                className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
                end={item.path === '/'}
                onClick={() => setMenuOpen(false)}
              >
                {item.label || t[item.key]}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="navbar-right">
          <a href="tel:+278378406789" className="btn btn-primary navbar-cta">
            {t.callUs}
          </a>
        </div>
      </div>
    </nav>
  )
}
