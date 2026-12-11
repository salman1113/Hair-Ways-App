import { Scissors, Brush, Flame, Palette, Sparkles, Droplets, MessageCircle } from 'lucide-react'
import { services, whatsappLink } from '../siteData'
import SectionHeading from './SectionHeading'
import useReveal from '../useReveal'

const icons = { Scissors, Brush, Flame, Palette, Sparkles, Droplets }

function ServiceCard({ icon, title, text }) {
  const ref = useReveal()
  const Icon = icons[icon] ?? Scissors
  return (
    <div
      ref={ref}
      className="reveal group rounded-2xl border border-white/10 bg-white/[0.03] p-8 hover:border-gold/50 hover:bg-white/[0.06] transition-colors"
    >
      <div className="w-12 h-12 rounded-full bg-gold/15 text-gold flex items-center justify-center mb-6 group-hover:bg-gold group-hover:text-black transition-colors">
        <Icon size={22} />
      </div>
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="mt-3 text-white/55 leading-relaxed">{text}</p>
    </div>
  )
}

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-ink">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          light
          eyebrow="Our Services"
          title="Everything you need to look your best"
          text="Ask us about prices and combo packages. We are happy to help you pick the right service."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>
        <div className="mt-14 text-center">
          <a
            href={whatsappLink('Hi Hair Ways, could you share your service prices?')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-gold text-gold font-semibold hover:bg-gold hover:text-black transition-colors"
          >
            <MessageCircle size={18} /> Ask for prices on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
