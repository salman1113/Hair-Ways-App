import { Phone } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'
import { callLink, whatsappLink, todayHours } from '../siteData'
import Reveal from './Reveal'

// Dark "book now" band shown near the bottom of most pages.
export default function CtaBand({ title = 'Ready for a fresh cut?' }) {
  const today = todayHours()
  return (
    <section className="bg-ink text-paper">
      <div className="container-x py-20 md:py-28 grid lg:grid-cols-12 gap-10 items-end">
        <Reveal className="lg:col-span-7">
          <p className="eyebrow mb-5">Book your chair</p>
          <h2 className="display text-5xl md:text-7xl">{title}</h2>
        </Reveal>
        <Reveal delay={120} className="lg:col-span-5 lg:justify-self-end">
          <p className="text-paper/60 mb-6">
            Today ({today.day}): <span className="text-paper">{today.time}</span>
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={callLink} className="btn-brass"><Phone size={16} /> Call us</a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
              <WhatsAppIcon size={17} /> WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
