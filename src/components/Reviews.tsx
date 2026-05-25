import './Reviews.css'
import { useReveal } from '../hooks/useReveal'

const reviews = [
  {
    initials: 'JW',
    name: 'James W.',
    text: 'Best fade in the city. Marcus never rushes it.',
  },
  {
    initials: 'DK',
    name: 'David K.',
    text: 'Walked in a stranger, walked out a regular.',
  },
  {
    initials: 'AM',
    name: 'Andre M.',
    text: 'Two years, same quality every single visit.',
  },
]

function ReviewItem({
  review,
  ruled,
  delay,
}: {
  review: (typeof reviews)[number]
  ruled: boolean
  delay: number
}) {
  const reveal = useReveal(delay)

  return (
    <figure
      ref={reveal.ref}
      style={reveal.style}
      className={`review-strip__item ${ruled ? 'review-strip__item--ruled' : ''} ${reveal.className}`}
    >
      <span className="review-strip__avatar" aria-hidden="true">
        {review.initials}
      </span>
      <blockquote className="review-strip__quote">
        <p>{review.text}</p>
        <figcaption>{review.name}</figcaption>
      </blockquote>
    </figure>
  )
}

export default function Reviews() {
  return (
    <aside className="review-strip" aria-label="Customer reviews">
      <div className="review-strip__inner">
        {reviews.map((review, i) => (
          <ReviewItem
            key={review.initials}
            review={review}
            ruled={i < reviews.length - 1}
            delay={i * 120}
          />
        ))}
      </div>
    </aside>
  )
}
