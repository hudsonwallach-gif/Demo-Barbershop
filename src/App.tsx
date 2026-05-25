import Hero from './components/Hero'
import StyleGallery from './components/StyleGallery'
import Services from './components/Services'
import About from './components/About'
import Reviews from './components/Reviews'
import Booking from './components/Booking'
import Navigation from './components/Navigation'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <StyleGallery />
        <Services />
        <About />
        <Reviews />
        <Booking />
      </main>
      <Footer />
    </>
  )
}
