// ─────────────────────────────────────────────────────────────
//  All shop details live here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const shop = {
  name: 'Hair Ways',
  tagline: 'Classic cuts & modern grooming',
  // Phone in international format, digits only (used for call + WhatsApp links)
  phone: '919846452402',
  phoneDisplay: '+91 98464 52402',
  email: 'hello@hairways.com',
  // Short place name used in headings and text
  area: 'Nadapuram',
  address: 'Nadapuram – Kuttiady Rd, Nadapuram, Kerala 673504',
  // Google Maps plus code, used for the map embed and "Get directions" link
  mapQuery: 'MMQ5+44R Nadapuram, Kerala 673504',
  instagram: 'https://www.instagram.com/',
  facebook: 'https://www.facebook.com/',
}

export const whatsappLink = (text = 'Hi Hair Ways, I would like to book an appointment.') =>
  `https://wa.me/${shop.phone}?text=${encodeURIComponent(text)}`

export const callLink = `tel:+${shop.phone}`
export const mailLink = `mailto:${shop.email}`
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shop.mapQuery)}`
export const mapsEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(shop.mapQuery)}&output=embed`

export const hours = [
  { day: 'Monday', time: '9:00 AM – 8:00 PM' },
  { day: 'Tuesday', time: '9:00 AM – 8:00 PM' },
  { day: 'Wednesday', time: '9:00 AM – 8:00 PM' },
  { day: 'Thursday', time: '9:00 AM – 8:00 PM' },
  { day: 'Friday', time: '9:00 AM – 8:00 PM' },
  { day: 'Saturday', time: '9:00 AM – 8:00 PM' },
  { day: 'Sunday', time: '9:00 AM – 8:00 PM' },
]

export const todayHours = () => {
  const day = new Date().toLocaleDateString('en-US', { weekday: 'long' })
  return hours.find((h) => h.day === day) ?? hours[0]
}

// Booking form: the times customers can pick (24-hour clock).
// lastSlot is the latest start time, so the cut finishes before closing.
export const booking = {
  firstSlot: '09:00',
  lastSlot: '19:30',
  slotMinutes: 30,
}

const toMinutes = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

export const formatTime = (mins) => {
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`
}

// All bookable slots, e.g. [{ minutes: 540, label: '9:00 AM' }, ...]
export const timeSlots = (() => {
  const out = []
  for (let t = toMinutes(booking.firstSlot); t <= toMinutes(booking.lastSlot); t += booking.slotMinutes) {
    out.push({ minutes: t, label: formatTime(t) })
  }
  return out
})()

// A day listed as 'Closed' in `hours` can't be booked
export const isClosedOn = (date) => {
  const day = date.toLocaleDateString('en-US', { weekday: 'long' })
  return hours.find((h) => h.day === day)?.time === 'Closed'
}

// Services, grouped by category. Shown in full on the Services page;
// the first item of each category is featured on the Home page.
export const serviceGroups = [
  {
    category: 'Hair',
    items: [
      { name: 'Haircut & Style', text: 'A consultation, precision cut and finish styled to suit your face shape and hair type.' },
      { name: 'Skin & Taper Fades', text: 'Low, mid or high fades blended clean, paired with any style on top.' },
      { name: 'Kids’ Haircut', text: 'Patient, friendly cuts for young clients.' },
      { name: 'Hair Colouring', text: 'Grey coverage, highlights or full colour using quality, skin-safe products.' },
    ],
  },
  {
    category: 'Beard & Shave',
    items: [
      { name: 'Beard Trim & Shaping', text: 'Sharp line-ups, shaping and conditioning for a clean, defined beard.' },
      { name: 'Hot Towel Shave', text: 'A traditional straight-razor shave with hot towels for a smooth, close finish.' },
      { name: 'Beard Colouring', text: 'Natural-looking colour to even out or refresh your beard.' },
    ],
  },
  {
    category: 'Skin & Care',
    items: [
      { name: 'Facials', text: 'Cleansing and refreshing facials made for men’s skin.' },
      { name: 'Hair Spa', text: 'Nourishing treatment for healthier hair and a relaxed scalp.' },
      { name: 'Head Massage', text: 'A calm, stress-relieving massage to round off your visit.' },
    ],
  },
]

export const features = [
  { title: 'Skilled barbers', text: 'Experienced hands who take the time to get your cut right.' },
  { title: 'Quality products', text: 'Dermatologically tested grooming products, nothing harsh.' },
  { title: 'Clean & hygienic', text: 'Sanitised tools and fresh towels for every client.' },
  { title: 'Made for you', text: 'Every cut starts with a chat about what you want.' },
]

export const steps = [
  { title: 'Book', text: 'Call or WhatsApp us with a day and time. Walk-ins welcome when a chair is free.' },
  { title: 'Consult', text: 'Tell us what you like. We suggest what suits your face shape and hair.' },
  { title: 'Cut', text: 'Sit back while your barber works with care and attention to detail.' },
  { title: 'Finish', text: 'Styled, cleaned up and ready. We’ll show you how to keep it looking sharp.' },
]

// Photos live in public/styles/. Add or swap files there and list them here.
export const galleryCategories = ['All', 'Fades', 'Classic', 'Textured']

export const gallery = [
  { src: '/styles/high_skin_fade_with_pompadour.jpg', name: 'Skin Fade Pompadour', category: 'Fades' },
  { src: '/styles/textured_crop.jpg', name: 'Textured Crop', category: 'Textured' },
  { src: '/styles/classic_pompadour.jpg', name: 'Classic Pompadour', category: 'Classic' },
  { src: '/styles/short_afro.jpg', name: 'Short Afro Fade', category: 'Fades' },
  { src: '/styles/quiff.jpg', name: 'Quiff', category: 'Textured' },
  { src: '/styles/mid_fade_with_top_volume.jpg', name: 'Mid Fade', category: 'Fades' },
  { src: '/styles/side_part.jpg', name: 'Side Part', category: 'Classic' },
  { src: '/styles/faux_hawk.jpg', name: 'Faux Hawk', category: 'Fades' },
  { src: '/styles/slicked_back.jpg', name: 'Slicked Back', category: 'Classic' },
  { src: '/styles/messy_top.jpg', name: 'Messy Top', category: 'Textured' },
  { src: '/styles/undercut.jpg', name: 'Undercut', category: 'Fades' },
  { src: '/styles/short_back_and_sides.jpg', name: 'Short Back & Sides', category: 'Classic' },
  { src: '/styles/spiky_top.jpg', name: 'Spiky Top', category: 'Textured' },
  { src: '/styles/crew_cut.jpg', name: 'Crew Cut', category: 'Classic' },
  { src: '/styles/fringe.jpg', name: 'Fringe', category: 'Textured' },
  { src: '/styles/buzz_cut.jpg', name: 'Buzz Cut', category: 'Classic' },
  { src: '/styles/medium_length_swept_back.jpg', name: 'Swept Back', category: 'Textured' },
  { src: '/styles/side_parted_medium_hair.jpg', name: 'Side-Parted Medium', category: 'Classic' },
  { src: '/styles/fringe_bangs.jpg', name: 'Fringe Bangs', category: 'Textured' },
]

const unsplash = (id, w = 1400) => `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`

export const images = {
  interior: unsplash('photo-1585747860715-2ba37e788b70'),
  fade: unsplash('photo-1599351431202-1e0f0137899a'),
  cutting: unsplash('photo-1622286342621-4bd786c2447c'),
  tools: unsplash('photo-1621605815971-fbc98d665033'),
}

export const faqs = [
  { q: 'How do I book an appointment?', a: 'Call us, send a WhatsApp message, or use the booking form above. We’ll confirm your slot. Walk-ins are welcome when a chair is free.' },
  { q: 'What are your opening hours?', a: 'We are open every day, including Sunday, from 9:00 AM to 8:00 PM.' },
  { q: 'How much does a haircut cost?', a: 'Prices depend on the service and your hair length. Message us on WhatsApp and we’ll share our current price list.' },
  { q: 'Which payment methods do you accept?', a: 'Cash, UPI (Google Pay, PhonePe, Paytm) and cards.' },
  { q: 'Are the products you use safe?', a: 'Yes. We use only quality, dermatologically tested grooming products.' },
]
