import { CheckCircle2 } from 'lucide-react'
import { features, shop, aboutImage } from '../siteData'
import useReveal from '../useReveal'

export default function About() {
  const imgRef = useReveal()
  const textRef = useReveal()
  return (
    <section id="about" className="py-24 md:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-14 items-center">
        <div ref={imgRef} className="reveal relative">
          <img
            src={aboutImage}
            alt="Inside the Hair Ways salon"
            className="w-full h-[460px] object-cover rounded-3xl"
            loading="lazy"
          />
          <div className="absolute -bottom-6 -right-2 md:-right-6 bg-ink text-white rounded-2xl px-6 py-5 shadow-xl">
            <p className="font-serif text-3xl text-gold">{shop.hoursDays}</p>
            <p className="text-sm text-white/60">{shop.hoursTime}</p>
          </div>
        </div>

        <div ref={textRef} className="reveal">
          <p className="text-gold text-xs font-semibold uppercase tracking-[0.25em] mb-3">About Us</p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold leading-tight">
            The art of grooming, done right.
          </h2>
          <p className="mt-5 text-gray-500 leading-relaxed">
            Hair Ways is a men’s grooming salon in Perambra, Calicut. We blend expert craftsmanship with modern style,
            from clean classic cuts to sharp fades and beard work, so you leave looking and feeling your best.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 gap-6">
            {features.map((f) => (
              <div key={f.title} className="flex gap-3">
                <CheckCircle2 className="text-gold shrink-0 mt-0.5" size={22} />
                <div>
                  <h3 className="font-semibold">{f.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
