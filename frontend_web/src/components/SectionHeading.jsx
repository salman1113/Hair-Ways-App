import useReveal from '../useReveal'

export default function SectionHeading({ eyebrow, title, text, light = false }) {
  const ref = useReveal()
  return (
    <div ref={ref} className="reveal max-w-2xl mx-auto text-center mb-14">
      <p className="text-gold text-xs font-semibold uppercase tracking-[0.25em] mb-3">{eyebrow}</p>
      <h2 className={`font-serif text-4xl md:text-5xl font-semibold leading-tight ${light ? 'text-white' : 'text-[#1A1A1A]'}`}>
        {title}
      </h2>
      {text && <p className={`mt-4 ${light ? 'text-white/60' : 'text-gray-500'}`}>{text}</p>}
    </div>
  )
}
