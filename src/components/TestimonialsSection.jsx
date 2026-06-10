import React from 'react'
import './TestimonialsSection.css'

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    location: 'Delhi',
    review:
      'I started my aligner treatment 6 months ago and the results are amazing. The doctors at Whistle are super professional and supportive throughout.',
    rating: 5,
    image: 'https://picsum.photos/seed/priya/60/60',
  },
  {
    id: 2,
    name: 'Rohan Mehta',
    location: 'Mumbai',
    review:
      'Very smooth experience from consultation to delivery. The aligners fit perfectly and I can already see the difference in just 3 months!',
    rating: 5,
    image: 'https://picsum.photos/seed/rohan/60/60',
  },
  {
    id: 3,
    name: 'Sneha Iyer',
    location: 'Bangalore',
    review:
      'Affordable, effective, and the team is always available on WhatsApp for any questions. Highly recommend Whistle to anyone considering aligners.',
    rating: 4,
    image: 'https://picsum.photos/seed/sneha/60/60',
  },
]

function TestimonialsSection() {
  return (
    <section className="testimonials-section">
      <div className="testimonials-container">
        <div className="section-header">
          <h2 className="section-title">What Our Patients Say</h2>
          <p className="section-subtitle">
            Real stories from real people who transformed their smile with Whistle.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((item) => (
            <div key={item.id} className="testimonial-card">
              <div className="stars">
                {'★'.repeat(item.rating)}
                {'☆'.repeat(5 - item.rating)}
              </div>
              <p className="review-text">"{item.review}"</p>
              <div className="reviewer-info">
                <img
                  src={item.image}
                  alt={item.name}
                  className="reviewer-avatar"
                />
                <div>
                  <p className="reviewer-name">{item.name}</p>
                  <p className="reviewer-location">{item.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
