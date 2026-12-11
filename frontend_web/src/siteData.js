// ─────────────────────────────────────────────────────────────
//  All shop details live here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const shop = {
  name: 'Hair Ways',
  fullName: 'Hair Ways Gents Beauty Parlour',
  tagline: 'Gents hair & grooming',
  since: 2019,
  // Phone in international format, digits only (used for call + WhatsApp links)
  phone: '919846452402',
  phoneDisplay: '+91 98464 52402',
  // Short place name used in headings and text
  area: 'Nadapuram',
  address: 'Nadapuram – Kuttiady Rd, Nadapuram, Kozhikode, Kerala 673504',
  // Google Maps plus code, used for the map embed and "Get directions" link
  mapQuery: 'MMQ5+44R Nadapuram, Kerala 673504',
  instagram: 'https://www.instagram.com/hairwaysnadapuram/',
  instagramHandle: '@hairwaysnadapuram',
  payments: 'Cash, UPI and tap-to-pay',
}

// Customer rating. Update these numbers from Google / Justdial now and then.
export const reviews = {
  rating: 3.9,
  count: '45+',
  sources: 'Google & Justdial',
  // Opens the shop on Google Maps, where people can read and write reviews
  googleLink: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Hair Ways Gents Beauty Parlour, Nadapuram')}`,
}

export const yearsOpen = () => new Date().getFullYear() - shop.since

export const whatsappLink = (text = 'Hi Hair Ways, I would like to book an appointment.') =>
  `https://wa.me/${shop.phone}?text=${encodeURIComponent(text)}`

export const callLink = `tel:+${shop.phone}`
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shop.mapQuery)}`
export const mapsEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(shop.mapQuery)}&output=embed`

export const hours = [
  { day: 'Monday', time: '9:00 AM – 9:00 PM' },
  { day: 'Tuesday', time: '9:00 AM – 9:00 PM' },
  { day: 'Wednesday', time: '9:00 AM – 9:00 PM' },
  { day: 'Thursday', time: '9:00 AM – 9:00 PM' },
  { day: 'Friday', time: '9:00 AM – 9:00 PM' },
  { day: 'Saturday', time: '8:00 AM – 9:00 PM' },
  { day: 'Sunday', time: '8:00 AM – 9:00 PM' },
]

// Short version of the hours, used in the footer
export const hoursSummary = [
  { days: 'Mon – Fri', time: '9 AM – 9 PM' },
  { days: 'Sat – Sun', time: '8 AM – 9 PM' },
]

export const todayHours = () => {
  const day = new Date().toLocaleDateString('en-US', { weekday: 'long' })
  return hours.find((h) => h.day === day) ?? hours[0]
}

// Booking form: the times customers can pick (24-hour clock).
// lastSlot is the latest start time, so the cut finishes before closing.
export const booking = {
  firstSlot: '09:00',
  lastSlot: '20:30',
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
// the first two of each category are featured on the Home page.
export const serviceGroups = [
  {
    category: 'Hair',
    items: [
      { name: 'Haircuts', text: 'Classic and modern cuts, from low fades and crops to wolf cuts, shaped to suit you.' },
      { name: 'Kids’ Haircuts', text: 'Patient, friendly cuts in a kid-friendly salon.' },
      { name: 'Styling & Blow-dry', text: 'Blow-drying, curling and styling for a finished look, for every day or a big day.' },
      { name: 'Hair Colouring', text: 'Grey coverage, highlights or full colour.' },
      { name: 'Straightening & Rebonding', text: 'Smooth, straight, manageable hair that lasts.' },
      { name: 'Hair Spa', text: 'A nourishing treatment for healthier hair and a relaxed scalp.' },
    ],
  },
  {
    category: 'Beard',
    items: [
      { name: 'Beard Styling', text: 'Precision shaping and sharp line-ups for a defined beard.' },
      { name: 'Trim & Shave', text: 'A neat trim or a clean, close shave.' },
      { name: 'Beard Care', text: 'Conditioning and care to keep your beard soft and healthy.' },
    ],
  },
  {
    category: 'Skin & Grooming',
    items: [
      { name: 'Facials', text: 'Cleansing and refreshing facials made for men’s skin.' },
      { name: 'Clean-up', text: 'A quick skin refresh that leaves your face clear and bright.' },
      { name: 'Tan Removal', text: 'Treatment to lift sun tan and even out your skin tone.' },
      { name: 'Hair Removal', text: 'Neat, hygienic hair removal.' },
      { name: 'Groom Makeup', text: 'Complete grooming and makeup for the groom’s big day.' },
    ],
  },
]

export const features = [
  { title: 'Since 2019', text: 'Years of modern looks and sharp finishes in Nadapuram.' },
  { title: 'Open every day', text: 'Walk in or book ahead, seven days a week, until 9 PM.' },
  { title: 'Kid-friendly', text: 'A relaxed salon where kids are welcome too.' },
  { title: 'Easy payment', text: 'Pay by cash, UPI or tap-to-pay.' },
]

export const steps = [
  { title: 'Book', text: 'Call or WhatsApp us with a day and time, or just walk in.' },
  { title: 'Consult', text: 'Tell us what you like. We suggest what suits your face shape and hair.' },
  { title: 'Cut', text: 'Sit back while your barber works with care and attention to detail.' },
  { title: 'Finish', text: 'Styled, cleaned up and ready. Pay by cash, UPI or tap-to-pay.' },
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
  { q: 'How do I book an appointment?', a: 'Call us, send a WhatsApp message, or use the booking form above. Walk-ins are welcome every day too.' },
  { q: 'What are your opening hours?', a: 'Monday to Friday, 9:00 AM to 9:00 PM. Saturday and Sunday, 8:00 AM to 9:00 PM.' },
  { q: 'When is the salon busiest?', a: 'Sunday afternoons and evenings are our peak time. Come earlier in the day or book ahead to avoid a wait.' },
  { q: 'Do you cut kids’ hair?', a: 'Yes. We’re a kid-friendly salon and happy to cut hair for children of all ages.' },
  { q: 'How much does a haircut cost?', a: 'Prices depend on the service and your hair length. Message us on WhatsApp and we’ll share our current price list.' },
  { q: 'Which payment methods do you accept?', a: 'Cash, UPI and tap-to-pay.' },
  { q: 'Do you do groom makeup for weddings?', a: 'Yes. Contact us ahead of the date so we can plan your full groom package.' },
]
