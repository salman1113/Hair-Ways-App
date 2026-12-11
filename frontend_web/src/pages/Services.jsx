import { serviceGroups, whatsappLink, images } from '../siteData'
import PageHero from '../components/PageHero'
import WhatsAppIcon from '../components/WhatsAppIcon'
import Reveal from '../components/Reveal'
import CtaBand from '../components/CtaBand'
import usePageTitle from '../usePageTitle'

export default function Services() {
  usePageTitle('Services')
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={<>Everything for a <em className="font-normal text-brass">sharper</em> you.</>}
        text="From a quick clean-up to the full works, every service starts with a short consultation so we get it right."
      />

      <section className="py-20 md:py-28">
        <div className="container-x grid lg:grid-cols-12 gap-14">
          {/* Sticky side note */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 space-y-6">
              <Reveal>
                <img src={images.fade} alt="Fresh skin fade with a beard line-up" className="w-full aspect-[4/3] lg:aspect-[4/5] object-cover rounded-3xl" loading="lazy" />
              </Reveal>
              <Reveal className="rounded-3xl border border-line p-7">
                <p className="font-display text-2xl">About pricing</p>
                <p className="mt-3 text-muted leading-relaxed">
                  Prices depend on the service and your hair length. Message us and we’ll send our current price list
                  and any combo offers.
                </p>
                <a
                  href={whatsappLink('Hi Hair Ways, could you share your price list?')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-dark mt-6 w-full"
                >
                  <WhatsAppIcon size={17} /> Get prices on WhatsApp
                </a>
              </Reveal>
            </div>
          </aside>

          {/* Service list */}
          <div className="lg:col-span-7 lg:col-start-6 space-y-20">
            {serviceGroups.map((g, gi) => (
              <div key={g.category} id={g.category.toLowerCase().replace(/[^a-z]+/g, '-')}>
                <Reveal className="flex items-baseline gap-4 mb-4">
                  <span className="text-sm text-brass tabular-nums">{String(gi + 1).padStart(2, '0')}</span>
                  <h2 className="display text-4xl md:text-5xl">{g.category}</h2>
                </Reveal>
                <ul className="border-t border-ink">
                  {g.items.map((s) => (
                    <Reveal as="li" key={s.name} className="border-b border-line py-7 grid sm:grid-cols-12 gap-3">
                      <h3 className="sm:col-span-5 font-display text-2xl">{s.name}</h3>
                      <p className="sm:col-span-7 text-muted leading-relaxed">{s.text}</p>
                    </Reveal>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Know what you want? Let’s book it." />
    </>
  )
}
