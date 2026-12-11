import { Instagram, Facebook, Phone, Mail, MapPin } from 'lucide-react'
import { shop, callLink } from '../siteData'

export default function Footer() {
  return (
    <footer className="bg-ink text-white/60 pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <img src="/icon.png" alt="" className="w-10 h-10 object-contain" />
            <span className="text-2xl font-bold text-white tracking-tight">Hair Ways<span className="text-gold">.</span></span>
          </div>
          <p className="max-w-xs text-sm">Stay sharp, stay confident. {shop.tagline}.</p>
          <div className="flex gap-3 mt-6">
            <a href={shop.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="p-2.5 rounded-full border border-white/15 hover:bg-gold hover:border-gold hover:text-black transition-colors">
              <Instagram size={18} />
            </a>
            <a href={shop.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="p-2.5 rounded-full border border-white/15 hover:bg-gold hover:border-gold hover:text-black transition-colors">
              <Facebook size={18} />
            </a>
          </div>
        </div>

        <div className="text-sm space-y-2.5">
          <p className="text-white font-semibold mb-3">Explore</p>
          <a href="#about" className="block hover:text-gold">About</a>
          <a href="#services" className="block hover:text-gold">Services</a>
          <a href="#gallery" className="block hover:text-gold">Gallery</a>
          <a href="#visit" className="block hover:text-gold">Hours & Location</a>
        </div>

        <div className="text-sm space-y-3">
          <p className="text-white font-semibold mb-3">Contact</p>
          <a href={callLink} className="flex items-center gap-2 hover:text-gold"><Phone size={14} /> {shop.phoneDisplay}</a>
          <a href={`mailto:${shop.email}`} className="flex items-center gap-2 hover:text-gold"><Mail size={14} /> {shop.email}</a>
          <p className="flex items-center gap-2"><MapPin size={14} /> {shop.address}</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 mt-12 pt-6 border-t border-white/10 text-xs text-white/40">
        © {new Date().getFullYear()} Hair Ways. All rights reserved.
      </div>
    </footer>
  )
}
