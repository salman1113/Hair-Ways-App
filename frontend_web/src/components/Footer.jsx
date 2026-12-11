import { Link } from 'react-router-dom'
import { Instagram, Facebook } from 'lucide-react'
import { shop, hours, callLink, mailLink, mapsLink } from '../siteData'

export default function Footer() {
  return (
    <footer className="bg-ink text-paper/60 border-t border-paper/10">
      <div className="container-x pt-20 pb-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link to="/" className="flex items-center gap-3">
              <img src="/icon.png" alt="" className="h-11 w-11 object-contain" />
              <span className="font-display text-3xl text-paper tracking-tight">Hair Ways</span>
            </Link>
            <p className="mt-5 max-w-xs leading-relaxed">
              {shop.tagline} in {shop.area}. Stay sharp, stay confident.
            </p>
            <div className="mt-6 flex gap-3">
              <a href={shop.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-paper/20 hover:bg-brass hover:border-brass hover:text-ink transition-colors">
                <Instagram size={17} />
              </a>
              <a href={shop.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full border border-paper/20 hover:bg-brass hover:border-brass hover:text-ink transition-colors">
                <Facebook size={17} />
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow mb-5">Pages</p>
            <ul className="space-y-3 text-sm">
              <li><Link to="/about" className="hover:text-paper">About</Link></li>
              <li><Link to="/services" className="hover:text-paper">Services</Link></li>
              <li><Link to="/gallery" className="hover:text-paper">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-paper">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow mb-5">Visit</p>
            <ul className="space-y-3 text-sm">
              <li><a href={mapsLink} target="_blank" rel="noopener noreferrer" className="hover:text-paper">{shop.address}</a></li>
              <li><a href={callLink} className="hover:text-paper">{shop.phoneDisplay}</a></li>
              <li><a href={mailLink} className="hover:text-paper">{shop.email}</a></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow mb-5">Hours</p>
            <ul className="space-y-2 text-sm">
              {hours.every((h) => h.time === hours[0].time) ? (
                <li className="flex justify-between gap-4"><span>Every day</span><span className="text-paper">{hours[0].time}</span></li>
              ) : (
                hours.map((h) => (
                  <li key={h.day} className="flex justify-between gap-4"><span>{h.day}</span><span className="text-paper">{h.time}</span></li>
                ))
              )}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-paper/10 flex flex-col sm:flex-row justify-between gap-3 text-xs text-paper/40">
          <p>© {new Date().getFullYear()} Hair Ways. All rights reserved.</p>
          <p>Nadapuram · Kozhikode · Kerala</p>
        </div>
      </div>
    </footer>
  )
}
