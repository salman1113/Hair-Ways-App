import { Clock, MapPin, Phone, MessageCircle, Navigation } from 'lucide-react'
import { shop, hours, callLink, whatsappLink, mapsLink, mapsEmbed } from '../siteData'
import SectionHeading from './SectionHeading'
import useReveal from '../useReveal'

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

export default function Visit() {
  const today = DAYS[new Date().getDay()]
  const cardRef = useReveal()
  const mapRef = useReveal()

  return (
    <section id="visit" className="py-24 md:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Visit Us"
          title="Book your spot"
          text="Call or WhatsApp us to book a time. Walk-ins are welcome when a chair is free."
        />

        <div className="grid lg:grid-cols-5 gap-8">
          <div ref={cardRef} className="reveal lg:col-span-2 rounded-3xl bg-ink text-white p-8 md:p-10">
            <h3 className="flex items-center gap-2 text-gold font-semibold uppercase tracking-widest text-xs mb-6">
              <Clock size={16} /> Opening Hours
            </h3>
            <ul className="divide-y divide-white/10">
              {hours.map((h) => (
                <li
                  key={h.day}
                  className={`flex justify-between py-3 text-sm ${h.day === today ? 'text-gold font-semibold' : 'text-white/70'}`}
                >
                  <span>
                    {h.day}
                    {h.day === today && <span className="ml-2 text-[10px] uppercase tracking-wider">Today</span>}
                  </span>
                  <span>{h.time}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 space-y-3 text-sm">
              <p className="flex gap-3 text-white/70"><MapPin size={18} className="text-gold shrink-0" /> {shop.address}</p>
              <p className="flex gap-3 text-white/70"><Phone size={18} className="text-gold shrink-0" /> {shop.phoneDisplay}</p>
            </div>

            <div className="mt-8 grid sm:grid-cols-2 gap-3">
              <a href={callLink} className="inline-flex justify-center items-center gap-2 py-3 rounded-full bg-gradient-to-r from-gold to-gold-dark text-black font-bold">
                <Phone size={16} /> Call Now
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center items-center gap-2 py-3 rounded-full border border-white/25 font-semibold hover:border-gold hover:text-gold transition-colors"
              >
                <MessageCircle size={16} /> WhatsApp
              </a>
            </div>
          </div>

          <div ref={mapRef} className="reveal lg:col-span-3 relative rounded-3xl overflow-hidden min-h-[380px] bg-cream">
            <iframe
              title="Hair Ways location on Google Maps"
              src={mapsEmbed}
              className="absolute inset-0 w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              href={mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-5 left-5 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-ink text-white text-sm font-semibold shadow-lg hover:text-gold transition-colors"
            >
              <Navigation size={16} /> Get directions
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
