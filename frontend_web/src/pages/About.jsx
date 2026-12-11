import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { images, features, steps, shop } from '../siteData'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import CtaBand from '../components/CtaBand'
import usePageTitle from '../usePageTitle'

const values = [
  { title: 'Craft', text: 'We treat every haircut as a piece of work worth getting right, from the first section to the final line-up.' },
  { title: 'Cleanliness', text: 'Tools are sanitised between clients, towels are fresh and the shop is kept spotless.' },
  { title: 'Comfort', text: 'Good chairs, a calm space and no rush. Your visit should be the best part of your day.' },
  { title: 'Care', text: 'We listen first, give honest advice and make sure you leave happy with what you see.' },
]

export default function About() {
  usePageTitle('About')
  return (
    <>
      <PageHero
        eyebrow="About Hair Ways"
        title={<>Grooming with <em className="font-normal text-brass">character.</em></>}
        text={`Hair Ways is a men’s grooming salon in ${shop.area}, Kozhikode. We blend classic barbering with modern style, and we keep things simple: great cuts, honest advice and a chair you’ll want to come back to.`}
      />

      {/* ── Story ─────────────────────────────── */}
      <section className="py-24 md:py-32">
        <div className="container-x grid lg:grid-cols-12 gap-14 items-start">
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <img src={images.cutting} alt="Barber styling a client's hair" className="w-full aspect-[4/5] object-cover rounded-3xl" loading="lazy" />
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7 space-y-8 text-lg leading-relaxed text-muted">
            <Reveal>
              <p className="eyebrow mb-5">Our story</p>
              <h2 className="display text-4xl md:text-5xl text-ink">Built around one simple idea: do every cut properly.</h2>
            </Reveal>
            <Reveal>
              <p>
                We started Hair Ways because we wanted a place where men in {shop.area} could get a genuinely good haircut
                without the rush. A place that feels relaxed, looks clean, and where the barber actually listens.
              </p>
            </Reveal>
            <Reveal>
              <p>
                Today we offer everything from classic cuts and skin fades to beard styling, hot towel shaves, colour and
                facials. Whatever you come in for, you get the same attention to detail and the same friendly welcome.
              </p>
            </Reveal>
            <Reveal>
              <ul className="grid sm:grid-cols-2 gap-6 pt-4">
                {features.map((f) => (
                  <li key={f.title} className="border-t border-line pt-5">
                    <p className="font-display text-xl text-ink">{f.title}</p>
                    <p className="mt-2 text-base">{f.text}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Values ────────────────────────────── */}
      <section className="py-24 md:py-32 bg-ink text-paper">
        <div className="container-x">
          <Reveal className="max-w-2xl mb-16">
            <p className="eyebrow mb-5">What we stand for</p>
            <h2 className="display text-4xl md:text-6xl">Four things we never compromise on.</h2>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-px bg-paper/10">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 80} className="bg-ink p-8 md:p-12">
                <p className="text-sm text-brass tabular-nums mb-6">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="display text-4xl md:text-5xl">{v.title}</h3>
                <p className="mt-4 text-paper/60 max-w-md leading-relaxed">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Your visit ────────────────────────── */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <Reveal>
              <p className="eyebrow mb-5">Your visit</p>
              <h2 className="display text-4xl md:text-6xl">What to expect</h2>
            </Reveal>
            <Reveal delay={100}><Link to="/services" className="link-arrow">See our services <ArrowRight size={15} /></Link></Reveal>
          </div>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 80}>
                <div className="flex items-center gap-4 mb-6">
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-brass text-brass font-display text-xl">{i + 1}</span>
                  <span className="h-px flex-1 bg-line" />
                </div>
                <h3 className="font-display text-2xl">{s.title}</h3>
                <p className="mt-3 text-muted leading-relaxed">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand title="Come and see us." />
    </>
  )
}
