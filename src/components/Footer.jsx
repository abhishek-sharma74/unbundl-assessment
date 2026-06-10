import React from 'react'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <span className="footer-logo">whistle<span className="logo-dot">.</span></span>
          <p className="footer-tagline">Your smile, perfected.</p>
        </div>
        <div className="footer-links">
          <a href="#">Aligners</a>
          <a href="#">Braces</a>
          <a href="#">Find a Clinic</a>
          <a href="#">Contact Us</a>
        </div>
        <p className="footer-copy">© 2026 Whistle. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
