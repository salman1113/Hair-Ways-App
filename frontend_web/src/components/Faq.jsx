import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { faqs } from '../siteData'
import SectionHeading from './SectionHeading'

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="py-24 md:py-32 bg-cream">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading eyebrow="Got Questions?" title="Frequently asked questions" />
        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className="rounded-2xl bg-white border border-gray-200">
                <button
                  className="w-full flex items-center justify-between gap-4 text-left px-6 py-5 font-semibold"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                >
                  {f.q}
                  <span className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${isOpen ? 'bg-gold text-white' : 'bg-cream'}`}>
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>
                {isOpen && <p className="px-6 pb-6 -mt-1 text-gray-500 leading-relaxed">{f.a}</p>}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
