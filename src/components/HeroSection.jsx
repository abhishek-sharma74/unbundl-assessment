import React from 'react'
import './HeroSection.css'

function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-text">
          <span className="hero-badge">✦ Trusted by 1,000+ clinics</span>
          <h1 className="hero-heading">
            Your perfect smile <br />
            <span className="hero-highlight">starts here.</span>
          </h1>
          <p className="hero-subtext">
            Whistle offers doctor-supervised teeth aligners and braces backed by
            AI planning, 3D manufacturing, and India's largest orthodontist team.
          </p>
          <div className="hero-buttons">
            <button className="hero-btn-primary">Book Free Consultation</button>
            <button className="hero-btn-secondary">See How It Works →</button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">600+</span>
              <span className="stat-label">Clinics Across India</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <span className="stat-number">50k+</span>
              <span className="stat-label">Happy Patients</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <span className="stat-number">98%</span>
              <span className="stat-label">Satisfaction Rate</span>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://picsum.photos/seed/smile/560/480"
            alt="Whistle dental care"
          />
          <div className="hero-card floating-card">
            <span className="card-icon">😁</span>
            <div>
              <p className="card-title">Treatment Started</p>
              <p className="card-sub">Riya, Delhi • Aligners</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
