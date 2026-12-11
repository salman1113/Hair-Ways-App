import { Instagram } from 'lucide-react'
import { gallery, shop } from '../siteData'
import SectionHeading from './SectionHeading'
import useReveal from '../useReveal'

function Tile({ src, name }) {
  const ref = useReveal()
  return (
    <figure ref={ref} className="reveal group relative overflow-hidden rounded-2xl aspect-square bg-ink">
      <img
        src={src}
        alt={`${name} haircut`}
        loading="lazy"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      />
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pt-10 pb-3 text-white text-sm font-semibold">
        {name}
      </figcaption>
    </figure>
  )
}

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 md:py-32 bg-cream">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Gallery"
          title="Popular styles"
          text="Not sure what to get? Browse a few favourites and our barbers will tailor it to you."
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {gallery.map((g) => (
            <Tile key={g.src} {...g} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <a
            href={shop.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold hover:text-gold transition-colors"
          >
            <Instagram size={18} /> See more on Instagram
          </a>
        </div>
      </div>
    </section>
  )
}
