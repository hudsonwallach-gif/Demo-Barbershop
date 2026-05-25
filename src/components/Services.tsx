import './Services.css'
import { useReveal } from '../hooks/useReveal'
import { fallback, services as serviceImages } from '../data/images'

const services = [
  {
    name: 'Haircut',
    outcome: 'Sharp silhouette. Clean lines. Walk out looking put together.',
    image: serviceImages.haircut,
  },
  {
    name: 'Fade',
    outcome: 'Skin to length, blended seamless — no harsh transitions.',
    image: serviceImages.fade,
  },
  {
    name: 'Beard Trim',
    outcome: 'Sculpted shape, balanced density, edges that hold.',
    image: serviceImages.beardTrim,
  },
  {
    name: 'Line Up',
    outcome: 'Razor-crisp perimeter. Hairline and temples, locked in.',
    image: serviceImages.lineUp,
  },
  {
    name: 'Full Grooming',
    outcome: 'Head to jaw — one cohesive look, completely dialed.',
    image: serviceImages.fullGrooming,
  },
]

function ServicePanel({
  service,
  reverse,
}: {
  service: (typeof services)[number]
  reverse: boolean
}) {
  const reveal = useReveal()

  return (
    <article
      ref={reveal.ref}
      style={reveal.style}
      className={`service-panel ${reverse ? 'service-panel--reverse' : ''} ${reveal.className}`}
    >
      <div className="service-panel__visual img-zoom">
        <img
          className="brand-photo"
          src={service.image}
          alt={service.name}
          loading="lazy"
          onError={(e) => { e.currentTarget.src = fallback }}
        />
      </div>
      <div className="service-panel__content">
        <h2 className="service-panel__name">{service.name}</h2>
        <p className="service-panel__outcome">{service.outcome}</p>
        <a href="#book" className="btn btn--primary btn--sm">
          Book this
        </a>
      </div>
    </article>
  )
}

export default function Services() {
  return (
    <section className="services" id="services">
      {services.map((service, i) => (
        <ServicePanel key={service.name} service={service} reverse={i % 2 === 1} />
      ))}
    </section>
  )
}
