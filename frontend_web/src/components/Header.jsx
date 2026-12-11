import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'
import { callLink, shop } from '../siteData'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const close = () => setOpen(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <>
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'bg-paper/90 backdrop-blur-md border-b border-line' : 'bg-paper border-b border-transparent'
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between">
        <Link to="/" className="flex items-center gap-3 py-1.5" aria-label="Hair Ways home" onClick={close}>
          <img src="/icon.png" alt="" className="h-9 w-9 object-contain" />
          <span className="font-display text-2xl tracking-tight">Hair Ways</span>
        </Link>

        <nav className="hidden lg:block" aria-label="Main">
          <ul className="flex items-center gap-9 text-sm font-medium">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) =>
                    `relative py-1 transition-colors after:absolute after:left-0 after:-bottom-0.5 after:h-px after:bg-brass after:transition-all ${
                      isActive ? 'text-ink after:w-full' : 'text-muted hover:text-ink after:w-0 hover:after:w-full'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:flex items-center gap-5">
          <a href={callLink} className="text-sm font-semibold hover:text-brass transition-colors">{shop.phoneDisplay}</a>
          <Link to="/contact" className="btn-dark !py-2.5 !px-5">Book a visit</Link>
        </div>

        <button
          className="lg:hidden -mr-2 p-2"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

    </header>

    {/* Mobile menu: rendered outside the header so the header's blur
        doesn't trap this full-screen panel inside the header's box */}
      {open && (
        <div className="lg:hidden fixed inset-x-0 top-[72px] bottom-0 z-40 bg-paper overflow-y-auto">
          <nav className="container-x py-8" aria-label="Mobile">
            <ul className="divide-y divide-line border-y border-line">
              {links.map((l) => (
                <li key={l.to}>
                  <NavLink
                    to={l.to}
                    end={l.to === '/'}
                    onClick={close}
                    className={({ isActive }) => `block py-5 font-display text-3xl ${isActive ? 'text-brass' : ''}`}
                  >
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3">
              <a href={callLink} className="btn-dark"><Phone size={16} /> Call {shop.phoneDisplay}</a>
              <Link to="/contact" className="btn-outline" onClick={close}>Book a visit</Link>
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
