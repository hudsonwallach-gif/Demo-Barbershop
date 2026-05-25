import { useState } from 'react'
import './Booking.css'
import { useReveal } from '../hooks/useReveal'
import { hero } from '../data/images'

export default function Booking() {
  const [submitted, setSubmitted] = useState(false)
  const reveal = useReveal<HTMLDivElement>(150)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="reservation" id="book">
      <div className="reservation__backdrop" aria-hidden="true">
        <img className="brand-photo" src={hero} alt="" />
        <div className="reservation__veil" />
      </div>

      <div
        ref={reveal.ref}
        style={reveal.style}
        className={`reservation__card ${reveal.className}`}
      >
        <header className="reservation__header">
          <span className="eyebrow">Reserve a Seat</span>
          <h2 className="reservation__title">Book Your Next Cut</h2>
          <a href="tel:+12125551234" className="reservation__phone">
            (212) 555-1234
          </a>
        </header>

        {submitted ? (
          <div className="reservation__confirmed">
            <span className="reservation__check">✓</span>
            <p className="reservation__confirmed-title">Your seat is held.</p>
            <p className="reservation__confirmed-sub">See you in the chair.</p>
          </div>
        ) : (
          <form className="reservation__form" onSubmit={handleSubmit}>
            <div className="reservation__field">
              <label htmlFor="name">Name</label>
              <input id="name" type="text" placeholder="First & last" required />
            </div>
            <div className="reservation__field">
              <label htmlFor="service">Service</label>
              <select id="service" required defaultValue="">
                <option value="" disabled>Choose your cut</option>
                <option>Haircut</option>
                <option>Fade</option>
                <option>Beard Trim</option>
                <option>Line Up</option>
                <option>Full Grooming</option>
              </select>
            </div>
            <div className="reservation__field">
              <label htmlFor="date">Preferred Day</label>
              <input id="date" type="date" required />
            </div>
            <button type="submit" className="btn btn--primary btn--full">
              Reserve Your Seat
            </button>
          </form>
        )}

        <p className="reservation__note">
          Walk-ins welcome · Open daily 9–7
        </p>
      </div>
    </section>
  )
}
