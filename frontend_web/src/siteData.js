// ─────────────────────────────────────────────────────────────
//  All shop details live here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const shop = {
  name: 'Hair Ways',
  tagline: 'Classic cuts & modern grooming',
  // Phone in international format, digits only (used for call + WhatsApp links)
  phone: '919876543210',
  phoneDisplay: '+91 98765 43210',
  email: 'hello@hairways.com',
  hoursDays: 'Mon – Sat',
  hoursTime: '9:00 AM – 8:00 PM',
  address: 'Perambra, Calicut, Kerala',
  // Search text used for the Google Maps embed and "Get directions" link
  mapQuery: 'Hair Ways Salon, Perambra, Kozhikode, Kerala',
  instagram: 'https://www.instagram.com/',
  facebook: 'https://www.facebook.com/',
}

export const whatsappLink = (text = 'Hi Hair Ways, I would like to book an appointment.') =>
  `https://wa.me/${shop.phone}?text=${encodeURIComponent(text)}`

export const callLink = `tel:+${shop.phone}`

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shop.mapQuery)}`
export const mapsEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(shop.mapQuery)}&output=embed`

export const hours = [
  { day: 'Monday', time: '9:00 AM – 8:00 PM' },
  { day: 'Tuesday', time: '9:00 AM – 8:00 PM' },
  { day: 'Wednesday', time: '9:00 AM – 8:00 PM' },
  { day: 'Thursday', time: '9:00 AM – 8:00 PM' },
  { day: 'Friday', time: '9:00 AM – 8:00 PM' },
  { day: 'Saturday', time: '9:00 AM – 8:00 PM' },
  { day: 'Sunday', time: 'Closed' },
]

// icon: any name exported by lucide-react that is imported in Services.jsx
export const services = [
  { icon: 'Scissors', title: 'Haircuts & Fades', text: 'Classic cuts, skin fades, crops and modern styles, finished to suit your face shape.' },
  { icon: 'Brush', title: 'Beard Trim & Styling', text: 'Sharp line-ups, shaping and conditioning to keep your beard clean and defined.' },
  { icon: 'Flame', title: 'Hot Towel Shave', text: 'A traditional straight-razor shave with hot towels for a smooth, close finish.' },
  { icon: 'Palette', title: 'Hair Colouring', text: 'Grey coverage, highlights and full colour using quality, skin-safe products.' },
  { icon: 'Sparkles', title: 'Facials & Skin Care', text: 'Cleansing and refreshing facials made for men’s skin.' },
  { icon: 'Droplets', title: 'Hair Spa & Treatments', text: 'Nourishing treatments for healthier hair and scalp.' },
]

export const features = [
  { title: 'Skilled Professionals', text: 'Experienced barbers and stylists who know their craft.' },
  { title: 'Premium Products', text: 'Quality, dermatologically tested grooming products only.' },
  { title: 'Relaxing Ambience', text: 'Clean, comfortable chairs and a welcoming atmosphere.' },
  { title: 'Personal Service', text: 'Every cut is tailored to your style and hair type.' },
]

export const aboutImage = 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=1200&auto=format&fit=crop'

// Photos live in public/styles/. Add or swap files there and list them here.
export const gallery = [
  { src: '/styles/high_skin_fade_with_pompadour.jpg', name: 'Skin Fade Pompadour' },
  { src: '/styles/textured_crop.jpg', name: 'Textured Crop' },
  { src: '/styles/classic_pompadour.jpg', name: 'Classic Pompadour' },
  { src: '/styles/short_afro.jpg', name: 'Short Afro Fade' },
  { src: '/styles/quiff.jpg', name: 'Quiff' },
  { src: '/styles/mid_fade_with_top_volume.jpg', name: 'Mid Fade' },
  { src: '/styles/side_part.jpg', name: 'Side Part' },
  { src: '/styles/faux_hawk.jpg', name: 'Faux Hawk' },
]

export const faqs = [
  { q: 'How do I book an appointment?', a: 'Call us or send a WhatsApp message with your preferred day and time, and we will confirm your slot. Walk-ins are welcome when a chair is free.' },
  { q: 'What are your opening hours?', a: 'We are open Monday to Saturday, 9:00 AM to 8:00 PM. We are closed on Sundays.' },
  { q: 'What services do you offer?', a: 'Haircuts, fades, beard trims and styling, hot towel shaves, hair colouring, facials and hair spa treatments.' },
  { q: 'Which payment methods do you accept?', a: 'Cash, UPI (Google Pay, PhonePe, Paytm) and cards.' },
  { q: 'Are the products you use safe?', a: 'Yes. We use only quality, dermatologically tested grooming products.' },
]
