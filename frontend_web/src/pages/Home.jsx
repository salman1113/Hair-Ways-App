import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Phone, MapPin, Clock } from 'lucide-react'
import { shop, callLink, serviceGroups, gallery, features, images, todayHours, reviews } from '../siteData'
import Reveal from '../components/Reveal'
import CtaBand from '../components/CtaBand'
import Reviews, { Stars } from '../components/Reviews'
import usePageTitle from '../usePageTitle'

const ticker = ['Haircuts', 'Low Fades', 'Wolf Cuts', 'Beard Styling', 'Hair Colour', 'Rebonding', 'Hair Spa', 'Facials', 'Groom Makeup']
const featured = serviceGroups.flatMap((g) => g.items.slice(0, 2).map((s) => ({ ...s, category: g.category })))

export default function Home() {
  usePageTitle()
  const today = todayHours()

  return (
    <>
      {/* ── Hero ───────────────────────────────── */}
      <section className="relative grain overflow-hidden">
        <div className="container-x relative grid lg:grid-cols-12 gap-12 pt-12 md:pt-20 pb-16 lg:pb-24 items-center">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow mb-8 flex items-center gap-2"><MapPin size={13} /> Gents hair & grooming · {shop.area} · Since {shop.since}</p>
              <h1 className="display text-[3.4rem] leading-[0.95] sm:text-7xl md:text-8xl xl:text-[8.5rem]">
                Sharp cuts.
                <br />
                <em className="font-normal text-brass">Honest</em> craft.
              </h1>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-8 max-w-lg text-lg text-muted leading-relaxed">
                Modern looks and sharp finishes in {shop.area} since {shop.since}. Haircuts, beard styling, colour, facials and more, open every day.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link to="/contact" className="btn-dark">Book a visit <ArrowRight size={16} /></Link>
                <a href={callLink} className="btn-outline"><Phone size={16} /> {shop.phoneDisplay}</a>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
                <p className="flex items-center gap-2 text-sm text-muted">
                  <Clock size={15} className="text-brass" />
                  Today, {today.day}: <span className="text-ink font-semibold">{today.time}</span>
                </p>
                <a href={reviews.googleLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors">
                  <Stars rating={reviews.rating} size={14} />
                  <span><span className="text-ink font-semibold">{reviews.rating.toFixed(1)}</span> · {reviews.count} reviews</span>
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              <div className="aspect-[4/5] rounded-t-full bg-ink overflow-hidden relative">
                <div className="absolute inset-x-8 top-8 bottom-0 rounded-t-full border border-brass/50" />
                <img
                  src="/IMG_6803.PNG"
                  alt="Client with a fresh textured crop and skin fade"
                  className="absolute inset-x-0 bottom-0 w-full object-contain"
                  fetchPriority="high"
                />
              </div>
              <div className="absolute -left-4 sm:-left-10 bottom-10 bg-paper border border-line rounded-2xl px-5 py-4 shadow-[0_12px_40px_rgba(23,20,15,0.12)]">
                <p className="font-display text-3xl">Open daily</p>
                <p className="text-xs text-muted mt-0.5">Till 9 PM · Walk-ins welcome</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Ticker ─────────────────────────────── */}
      <div className="bg-ink text-paper overflow-hidden py-5 border-y border-ink" aria-hidden="true">
        <div className="marquee flex w-max">
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i} className="font-display text-2xl md:text-3xl font-light px-8 flex items-center gap-16">
              {t} <span className="text-brass text-lg">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── Welcome ────────────────────────────── */}
      <section className="py-24 md:py-36">
        <div className="container-x grid lg:grid-cols-12 gap-14 items-center">
          <Reveal className="lg:col-span-6 relative">
            <img src={images.interior} alt="Inside a Hair Ways barber station" className="w-full aspect-[5/4] object-cover rounded-3xl" loading="lazy" />
            <img
              src={images.tools}
              alt="Barber tools on the counter"
              className="hidden sm:block absolute -bottom-10 -right-6 w-48 aspect-square object-cover rounded-2xl border-[6px] border-paper"
              loading="lazy"
            />
          </Reveal>
          <Reveal delay={120} className="lg:col-span-5 lg:col-start-8">
            <p className="eyebrow mb-5">01 — Welcome</p>
            <h2 className="display text-4xl md:text-6xl">A neighbourhood barber that takes its time.</h2>
            <p className="mt-6 text-muted leading-relaxed text-lg">
              Hair Ways has been part of Nadapuram since {shop.since}. A good haircut starts with listening: tell us what
              you like, and we’ll shape a cut that suits your face and your hair, then finish it properly.
            </p>
            <Link to="/about" className="link-arrow mt-8">Our story <ArrowRight size={15} /></Link>
          </Reveal>
        </div>
      </section>

      {/* ── Services preview ───────────────────── */}
      <section className="py-24 md:py-32 bg-paper-2/60 border-y border-line">
        <div className="container-x">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <Reveal>
              <p className="eyebrow mb-5">02 — Services</p>
              <h2 className="display text-4xl md:text-6xl">What we do best</h2>
            </Reveal>
            <Reveal delay={100}><Link to="/services" className="link-arrow">All services <ArrowRight size={15} /></Link></Reveal>
          </div>

          <ul className="border-t border-line">
            {featured.map((s, i) => (
              <Reveal as="li" key={s.name} className="border-b border-line">
                <Link to="/services" className="group grid grid-cols-12 gap-4 items-baseline py-7 md:py-8">
                  <span className="col-span-2 md:col-span-1 text-sm text-muted tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  <span className="col-span-10 md:col-span-4 font-display text-2xl md:text-4xl group-hover:text-brass transition-colors">{s.name}</span>
                  <span className="col-span-10 col-start-3 md:col-span-5 md:col-start-auto text-muted">{s.text}</span>
                  <span className="hidden md:flex col-span-2 justify-end">
                    <ArrowUpRight className="text-muted group-hover:text-brass group-hover:rotate-45 transition-all" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Styles preview ─────────────────────── */}
      <section className="py-24 md:py-36">
        <div className="container-x">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <Reveal>
              <p className="eyebrow mb-5">03 — Styles</p>
              <h2 className="display text-4xl md:text-6xl">Find your next look</h2>
            </Reveal>
            <Reveal delay={100}><Link to="/gallery" className="link-arrow">View the gallery <ArrowRight size={15} /></Link></Reveal>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {gallery.slice(0, 4).map((g, i) => (
              <Reveal key={g.src} delay={i * 80} className={i % 2 ? 'lg:translate-y-12' : ''}>
                <Link to="/gallery" className="group block">
                  <div className="overflow-hidden rounded-2xl aspect-[3/4]">
                    <img src={g.src} alt={`${g.name} haircut`} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <p className="mt-3 font-display text-xl">{g.name}</p>
                  <p className="text-xs text-muted uppercase tracking-widest">{g.category}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why us ─────────────────────────────── */}
      <section className="pb-24 md:pb-36 pt-8 lg:pt-20">
        <div className="container-x">
          <Reveal className="max-w-2xl mb-14">
            <p className="eyebrow mb-5">04 — Why Hair Ways</p>
            <h2 className="display text-4xl md:text-6xl">The little things, done right.</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-line">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 80} className="border-r border-b border-line p-8 md:p-10">
                <p className="font-display text-5xl text-brass/70 mb-8">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="font-display text-2xl">{f.title}</h3>
                <p className="mt-3 text-muted leading-relaxed">{f.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Reviews />

      <CtaBand />
    </>
  )
}
