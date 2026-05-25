import './StyleGallery.css'
import { useReveal } from '../hooks/useReveal'
import { fallback, styles as styleImages } from '../data/images'

const styles = [
  { name: 'Fade', image: styleImages.fade, size: 'tall', offset: 'lg' },
  { name: 'Crop', image: styleImages.crop, size: 'wide', offset: 'sm' },
  { name: 'Beard Blend', image: styleImages.beardBlend, size: 'standard', offset: 'none' },
  { name: 'Buzz Cut', image: styleImages.buzzCut, size: 'compact', offset: 'md' },
  { name: 'Skin Fade', image: styleImages.skinFade, size: 'hero', offset: 'none' },
  { name: 'Textured Top', image: styleImages.texturedTop, size: 'tall', offset: 'sm' },
  { name: 'Line Up', image: styleImages.lineUp, size: 'standard', offset: 'lg' },
  { name: 'Taper', image: styleImages.taper, size: 'wide', offset: 'none' },
  { name: 'Hard Part', image: styleImages.hardPart, size: 'compact', offset: 'md' },
]

function StyleTile({
  style,
  index,
}: {
  style: (typeof styles)[number]
  index: number
}) {
  const reveal = useReveal(index * 90)

  return (
    <figure
      ref={reveal.ref}
      style={reveal.style}
      className={`style-wall__tile style-wall__tile--${style.size} style-wall__tile--offset-${style.offset} ${reveal.className}`}
    >
      <div className="style-wall__frame img-zoom">
        <img
          className="brand-photo"
          src={style.image}
          alt={style.name}
          loading="lazy"
          onError={(e) => { e.currentTarget.src = fallback }}
        />
      </div>
      <figcaption className="style-wall__label">{style.name}</figcaption>
    </figure>
  )
}

export default function StyleGallery() {
  const header = useReveal()

  return (
    <section className="style-wall" id="gallery">
      <header
        ref={header.ref}
        style={header.style}
        className={`style-wall__header ${header.className}`}
      >
        <span className="eyebrow eyebrow--display eyebrow--muted">Style Wall</span>
      </header>

      <div className="style-wall__masonry">
        {styles.map((style, i) => (
          <StyleTile key={style.name} style={style} index={i} />
        ))}
      </div>
    </section>
  )
}
