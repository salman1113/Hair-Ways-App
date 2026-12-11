import { useEffect, useState } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { callLink } from '../siteData'

const links = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#visit', label: 'Visit Us' },
  { href: '#faq', label: 'FAQ' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 md:px-6">
      <nav
        className={`mx-auto max-w-7xl mt-3 rounded-2xl border border-white/10 backdrop-blur-xl transition-all duration-300 ${
          scrolled ? 'bg-ink/90 shadow-[0_8px_32px_rgba(0,0,0,0.4)]' : 'bg-ink/70'
        }`}
      >
        <div className="flex items-center justify-between px-5 md:px-8 py-3">
          <a href="#top" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
            <img src="/icon.png" alt="" className="w-9 h-9 object-contain" />
            <span className="text-xl font-bold tracking-tight text-white">Hair Ways<span className="text-gold">.</span></span>
          </a>

          <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-white/75 hover:text-gold transition-colors">{l.label}</a>
              </li>
            ))}
          </ul>

          <a
            href={callLink}
            className="hidden md:inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-gold to-gold-dark text-black text-sm font-bold hover:shadow-[0_0_25px_rgba(193,157,108,0.45)] transition-shadow"
          >
            <Phone size={16} /> Call to Book
          </a>

          <button
            className="md:hidden text-white p-1"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {open && (
          <div className="md:hidden border-t border-white/10 px-5 pb-5 pt-3">
            <ul className="space-y-1">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)} className="block py-2.5 text-lg text-white/85 hover:text-gold">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={callLink}
              className="mt-4 flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gradient-to-r from-gold to-gold-dark text-black font-bold"
            >
              <Phone size={18} /> Call to Book
            </a>
          </div>
        )}
      </nav>
    </header>
  )
}
