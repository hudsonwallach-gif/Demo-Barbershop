import { hero } from '../data/images'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg">
        <img className="brand-photo" src={hero} alt="" />
        <div className="hero__overlay" />
      </div>

      <div className="hero__content">
        <h1 className="hero__title">
          Empire<span className="hero__title-accent"> Cuts</span>
        </h1>
        <p className="hero__sub">Precision grooming. No compromise.</p>
        <div className="hero__actions">
          <a href="#book" className="btn btn--gold">
            Book Appointment
          </a>
          <a href="tel:+12125551234" className="btn btn--ghost">
            Call Now
          </a>
        </div>
      </div>
    </section>
  )
}
