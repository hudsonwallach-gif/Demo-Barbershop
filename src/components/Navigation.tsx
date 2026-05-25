import { useEffect, useState } from 'react'
import './Navigation.css'

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
      <a href="#" className="nav__logo" aria-label="Empire Cuts home">
        <span className="nav__mark">E</span>
        <span className="nav__wordmark">mpire Cuts</span>
      </a>
      <nav className="nav__links" aria-label="Main">
        <a href="#gallery">Gallery</a>
        <a href="#services">Services</a>
        <a href="#book" className="nav__book">Book</a>
      </nav>
    </header>
  )
}
