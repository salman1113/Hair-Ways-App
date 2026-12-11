import Reveal from './Reveal'

// Title banner used at the top of every inner page.
export default function PageHero({ eyebrow, title, text, children }) {
  return (
    <section className="relative grain border-b border-line">
      <div className="container-x relative pt-16 pb-14 md:pt-24 md:pb-20">
        <Reveal>
          <p className="eyebrow mb-6">{eyebrow}</p>
          <h1 className="display text-5xl sm:text-6xl md:text-7xl lg:text-8xl max-w-5xl">{title}</h1>
        </Reveal>
        {(text || children) && (
          <Reveal delay={120} className="mt-8 grid md:grid-cols-12 gap-6">
            {text && <p className="md:col-span-6 md:col-start-7 text-lg text-muted leading-relaxed">{text}</p>}
            {children}
          </Reveal>
        )}
      </div>
    </section>
  )
}
