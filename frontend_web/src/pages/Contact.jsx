import { useState } from 'react'
import { Phone, Instagram, MapPin, Navigation, Plus, Minus } from 'lucide-react'
import { shop, hours, faqs, serviceGroups, callLink, whatsappLink, mapsLink, mapsEmbed, todayHours, timeSlots, isClosedOn } from '../siteData'
import PageHero from '../components/PageHero'
import WhatsAppIcon from '../components/WhatsAppIcon'
import Reveal from '../components/Reveal'
import usePageTitle from '../usePageTitle'

const allServices = serviceGroups.flatMap((g) => g.items.map((s) => s.name))
const field =
  'w-full rounded-xl border border-line bg-paper px-4 py-3.5 text-ink placeholder:text-muted/60 focus:outline-none focus:border-ink transition-colors'

// Local date as yyyy-mm-dd (the format date inputs use)
const toISODate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

// Slots still available on a date: on today, only times that haven't passed yet
function slotsFor(dateStr) {
  if (!dateStr || dateStr !== toISODate(new Date())) return timeSlots
  const now = new Date()
  const nowMins = now.getHours() * 60 + now.getMinutes()
  return timeSlots.filter((s) => s.minutes > nowMins)
}

function BookingForm() {
  const [form, setForm] = useState({ name: '', service: allServices[0], date: '', time: '', note: '' })
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const today = toISODate(new Date())
  const chosenDate = form.date ? new Date(`${form.date}T00:00`) : null
  const inPast = form.date && form.date < today
  const closed = chosenDate && isClosedOn(chosenDate)
  const slots = slotsFor(form.date)
  const dateProblem = inPast
    ? 'Please choose today or a later date.'
    : closed
      ? 'We are closed on that day. Please choose another date.'
      : form.date && slots.length === 0
        ? 'No more slots today. Please choose another date.'
        : ''

  // Changing the date clears a time that isn't available on the new date
  const setDate = (e) => {
    const date = e.target.value
    setForm((f) => ({ ...f, date, time: slotsFor(date).some((s) => String(s.minutes) === f.time) ? f.time : '' }))
  }

  const submit = (e) => {
    e.preventDefault()
    if (dateProblem) return
    const slot = timeSlots.find((s) => String(s.minutes) === form.time)
    const lines = [
      'Hi Hair Ways, I would like to book an appointment.',
      `Name: ${form.name}`,
      `Service: ${form.service}`,
      `Date: ${chosenDate.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}`,
      `Time: ${slot.label}`,
      form.note && `Note: ${form.note}`,
    ].filter(Boolean)
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
  }

  return (
    <form onSubmit={submit} className="rounded-3xl bg-paper-2/60 border border-line p-7 md:p-10 space-y-5">
      <div>
        <p className="font-display text-3xl">Request a booking</p>
        <p className="mt-2 text-sm text-muted">This opens WhatsApp with your details filled in. We’ll reply to confirm your slot.</p>
      </div>
      <label className="block">
        <span className="text-sm font-semibold">Your name</span>
        <input required maxLength={60} value={form.name} onChange={set('name')} className={`${field} mt-2`} placeholder="e.g. Arjun" autoComplete="name" />
      </label>
      <label className="block">
        <span className="text-sm font-semibold">Service</span>
        <select value={form.service} onChange={set('service')} className={`${field} mt-2`}>
          {allServices.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <div className="grid sm:grid-cols-2 gap-5">
        <label className="block">
          <span className="text-sm font-semibold">Date</span>
          <input
            type="date"
            required
            min={today}
            value={form.date}
            onChange={setDate}
            className={`${field} mt-2 ${dateProblem ? '!border-red-600' : ''}`}
            aria-invalid={dateProblem ? 'true' : undefined}
            aria-describedby="date-help"
          />
        </label>
        <label className="block">
          <span className="text-sm font-semibold">Time</span>
          <select
            required
            value={form.time}
            onChange={set('time')}
            disabled={!form.date || Boolean(dateProblem)}
            className={`${field} mt-2 disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <option value="" disabled>{form.date ? 'Choose a time' : 'Pick a date first'}</option>
            {slots.map((s) => (
              <option key={s.minutes} value={s.minutes}>{s.label}</option>
            ))}
          </select>
        </label>
      </div>
      <p id="date-help" className={`-mt-2 text-sm ${dateProblem ? 'text-red-700 font-medium' : 'text-muted'}`}>
        {dateProblem || `Bookings from ${timeSlots[0].label} to ${timeSlots[timeSlots.length - 1].label}, every day.`}
      </p>
      <label className="block">
        <span className="text-sm font-semibold">Anything else? <span className="font-normal text-muted">(optional)</span></span>
        <textarea maxLength={300} value={form.note} onChange={set('note')} rows={3} className={`${field} mt-2 resize-none`} placeholder="Style you want, number of people…" />
      </label>
      <button type="submit" className="btn w-full !py-4 bg-[#25D366] text-white hover:bg-[#1EBE5A]"><WhatsAppIcon size={18} /> Send on WhatsApp</button>
    </form>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <ul className="border-t border-ink">
      {faqs.map((f, i) => {
        const isOpen = open === i
        return (
          <li key={f.q} className="border-b border-line">
            <button className="w-full flex items-center justify-between gap-6 py-6 text-left" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}>
              <span className="font-display text-xl md:text-2xl">{f.q}</span>
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors ${isOpen ? 'bg-ink text-paper border-ink' : 'border-line'}`}>
                {isOpen ? <Minus size={16} /> : <Plus size={16} />}
              </span>
            </button>
            {isOpen && <p className="pb-7 pr-14 text-muted leading-relaxed">{f.a}</p>}
          </li>
        )
      })}
    </ul>
  )
}

export default function Contact() {
  usePageTitle('Contact & Booking')
  const today = todayHours().day

  const methods = [
    { icon: Phone, label: 'Call us', value: shop.phoneDisplay, href: callLink },
    { icon: WhatsAppIcon, label: 'WhatsApp', value: shop.phoneDisplay, href: whatsappLink(), external: true },
    { icon: Instagram, label: 'Instagram', value: shop.instagramHandle, href: shop.instagram, external: true },
    { icon: MapPin, label: 'Visit', value: shop.address, href: mapsLink, external: true },
  ]

  return (
    <>
      <PageHero
        eyebrow="Contact & booking"
        title={<>Let’s get you <em className="font-normal text-brass">booked</em> in.</>}
        text="Call, WhatsApp or send a booking request below. Walk-ins are welcome whenever a chair is free."
      />

      <section className="py-20 md:py-28">
        <div className="container-x grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-12">
            <Reveal>
              <ul className="grid sm:grid-cols-2 gap-4">
                {methods.map(({ icon: Icon, label, value, href, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="group block h-full rounded-2xl border border-line p-5 hover:border-ink transition-colors"
                    >
                      <Icon size={20} className="text-brass" />
                      <p className="mt-4 text-xs uppercase tracking-widest text-muted">{label}</p>
                      <p className="mt-1 font-semibold break-words group-hover:text-brass transition-colors">{value}</p>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal>
              <p className="eyebrow mb-5">Opening hours</p>
              <ul className="border-t border-ink">
                {hours.map((h) => (
                  <li key={h.day} className={`flex justify-between border-b border-line py-3.5 ${h.day === today ? 'font-semibold' : 'text-muted'}`}>
                    <span>
                      {h.day}
                      {h.day === today && <span className="ml-3 rounded-full bg-brass px-2 py-0.5 text-[10px] uppercase tracking-wider text-paper">Today</span>}
                    </span>
                    <span>{h.time}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
            <BookingForm />
          </Reveal>
        </div>
      </section>

      {/* ── Map ───────────────────────────────── */}
      <section className="container-x">
        <Reveal className="relative overflow-hidden rounded-3xl border border-line h-[420px] bg-paper-2">
          <iframe title="Hair Ways on Google Maps" src={mapsEmbed} className="absolute inset-0 h-full w-full border-0 grayscale-[40%]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="btn-dark absolute bottom-5 left-5 shadow-lg">
            <Navigation size={16} /> Get directions
          </a>
        </Reveal>
      </section>

      {/* ── FAQ ───────────────────────────────── */}
      <section className="py-24 md:py-32">
        <div className="container-x grid lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow mb-5">FAQ</p>
            <h2 className="display text-4xl md:text-6xl">Good questions.</h2>
            <p className="mt-5 text-muted">Can’t find your answer? Just give us a call.</p>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-7 lg:col-start-6">
            <Faq />
          </Reveal>
        </div>
      </section>
    </>
  )
}
