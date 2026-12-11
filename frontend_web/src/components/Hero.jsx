import { Phone, MessageCircle, MapPin, Star } from 'lucide-react'
import { shop, callLink, whatsappLink } from '../siteData'

export default function Hero() {
  return (
    <section id="top" className="relative bg-ink text-white overflow-hidden">
      {/* soft gold glow */}
      <div className="pointer-events-none absolute -top-40 right-0 w-[640px] h-[640px] rounded-full bg-gold/20 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 -left-40 w-[420px] h-[420px] rounded-full bg-gold/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 pt-32 md:pt-36 grid md:grid-cols-2 items-end gap-10">
        <div className="pb-16 md:pb-28">
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold mb-6">
            <MapPin size={14} /> {shop.address}
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05]">
            Look sharp,
            <br />
            <span className="italic text-gold">anytime.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg text-white/65">
            {shop.tagline}. Precision haircuts, beard styling and grooming by skilled barbers in a relaxed, welcoming space.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href={callLink}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-gold to-gold-dark text-black font-bold hover:shadow-[0_0_30px_rgba(193,157,108,0.45)] transition-shadow"
            >
              <Phone size={18} /> {shop.phoneDisplay}
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/25 font-semibold hover:border-gold hover:text-gold transition-colors"
            >
              <MessageCircle size={18} /> WhatsApp Us
            </a>
          </div>

          <div className="mt-10 flex items-center gap-3 text-sm text-white/60">
            <div className="flex text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            Trusted by clients across Perambra
          </div>
        </div>

        <div className="relative flex justify-center md:justify-end">
          <div className="absolute bottom-0 w-[85%] aspect-square rounded-full border border-gold/30" />
          <img
            src="/IMG_6803.PNG"
            alt="Client with a fresh textured crop and fade"
            className="relative w-full max-w-md md:max-w-lg object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  )
}
