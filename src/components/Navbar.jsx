import React, { useState } from 'react'
import './Navbar.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <span className="logo-text">whistle</span>
          <span className="logo-dot">.</span>
        </div>

        <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <li><a href="#">Aligners</a></li>
          <li><a href="#">Braces</a></li>
          <li><a href="#">Clinics</a></li>
          <li><a href="#">Reviews</a></li>
        </ul>

        <div className="navbar-actions">
          <button className="btn-outline">Login</button>
          <button className="btn-primary">Book Consultation</button>
        </div>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  )
}

export default Navbar
