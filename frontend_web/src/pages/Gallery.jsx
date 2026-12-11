import { useEffect, useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { gallery, galleryCategories, whatsappLink } from '../siteData'
import PageHero from '../components/PageHero'
import WhatsAppIcon from '../components/WhatsAppIcon'
import Reveal from '../components/Reveal'
import CtaBand from '../components/CtaBand'
import usePageTitle from '../usePageTitle'

function Lightbox({ items, index, onClose, onMove }) {
  const item = items[index]

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onMove(1)
      if (e.key === 'ArrowLeft') onMove(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose, onMove])

  return (
    <div className="fixed inset-0 z-[60] bg-ink/95 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={item.name} onClick={onClose}>
      <button className="absolute top-5 right-5 text-paper p-2" onClick={onClose} aria-label="Close"><X size={28} /></button>
      <button className="absolute left-2 md:left-8 text-paper p-3" onClick={(e) => { e.stopPropagation(); onMove(-1) }} aria-label="Previous photo">
        <ChevronLeft size={34} />
      </button>
      <figure className="max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
        <img src={item.src} alt={`${item.name} haircut`} className="w-full max-h-[75vh] object-contain rounded-2xl" />
        <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-4 text-paper">
          <span>
            <span className="font-display text-3xl">{item.name}</span>
            <span className="ml-3 text-xs uppercase tracking-widest text-paper/50">{item.category}</span>
          </span>
          <a
            href={whatsappLink(`Hi Hair Ways, I'd like to book a ${item.name} haircut.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-brass !py-2.5"
          >
            <WhatsAppIcon size={17} /> Book on WhatsApp
          </a>
        </figcaption>
      </figure>
      <button className="absolute right-2 md:right-8 text-paper p-3" onClick={(e) => { e.stopPropagation(); onMove(1) }} aria-label="Next photo">
        <ChevronRight size={34} />
      </button>
    </div>
  )
}

export default function Gallery() {
  usePageTitle('Gallery')
  const [filter, setFilter] = useState('All')
  const [open, setOpen] = useState(null)

  const items = filter === 'All' ? gallery : gallery.filter((g) => g.category === filter)
  const move = (step) => setOpen((i) => (i + step + items.length) % items.length)

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={<>Styles we <em className="font-normal text-brass">love</em> to cut.</>}
        text="Browse popular looks for inspiration. Tap any style to see it larger, then send it to us on WhatsApp to book."
      />

      <section className="py-16 md:py-24">
        <div className="container-x">
          <div className="flex flex-wrap gap-2 mb-12" role="tablist" aria-label="Filter styles">
            {galleryCategories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={filter === c}
                onClick={() => setFilter(c)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold border transition-colors ${
                  filter === c ? 'bg-ink text-paper border-ink' : 'border-line text-muted hover:border-ink hover:text-ink'
                }`}
              >
                {c}
                <span className="ml-2 text-xs opacity-60">{c === 'All' ? gallery.length : gallery.filter((g) => g.category === c).length}</span>
              </button>
            ))}
          </div>

          <div key={filter} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {items.map((g, i) => (
              <Reveal key={g.src} delay={(i % 4) * 60}>
                <button className="group block w-full text-left" onClick={() => setOpen(i)}>
                  <div className="overflow-hidden rounded-2xl aspect-[3/4] bg-paper-2">
                    <img src={g.src} alt={`${g.name} haircut`} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <p className="mt-3 font-display text-xl group-hover:text-brass transition-colors">{g.name}</p>
                  <p className="text-xs text-muted uppercase tracking-widest">{g.category}</p>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {open !== null && <Lightbox items={items} index={open} onClose={() => setOpen(null)} onMove={move} />}

      <CtaBand title="Seen a style you like?" />
    </>
  )
}
