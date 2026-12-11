import { whatsappLink } from '../siteData'
import WhatsAppIcon from './WhatsAppIcon'

// Green "Chat on WhatsApp" button fixed to the bottom-right corner.
export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full bg-[#25D366] py-3 pl-3.5 pr-5 text-white shadow-[0_8px_24px_rgba(37,211,102,0.45)] hover:bg-[#1EBE5A] hover:-translate-y-0.5 transition-all"
    >
      <WhatsAppIcon size={26} />
      <span className="leading-tight text-left">
        <span className="block text-[10px] font-medium uppercase tracking-wider opacity-90">Chat with us</span>
        <span className="block text-sm font-bold">WhatsApp</span>
      </span>
    </a>
  )
}
