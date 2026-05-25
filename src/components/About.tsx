import './About.css'
import { useReveal } from '../hooks/useReveal'

export default function About() {
  const reveal = useReveal<HTMLDivElement>()

  return (
    <section className="about-strip" id="about">
      <div
        ref={reveal.ref}
        style={reveal.style}
        className={`about-strip__inner ${reveal.className}`}
      >
        <p className="about-strip__story">
          <span className="about-strip__mark eyebrow">Est. 2018</span>
          Marcus opened Empire Cuts in a gutted storefront — two mirrors, one chair,
          and a playlist that never changed. Still four barbers. Still no rush.
          Just the kind of shop where your barber remembers your name and your line-up.
        </p>
        <blockquote className="about-strip__quote">
          <p>"If you walk out looking like everyone else, I didn't do my job."</p>
          <cite>— Marcus, founder</cite>
        </blockquote>
      </div>
    </section>
  )
}
