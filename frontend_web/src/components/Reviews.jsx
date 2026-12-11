import { Star, ArrowUpRight, PenLine } from 'lucide-react'
import { reviews } from '../siteData'
import Reveal from './Reveal'

// Five stars filled to match the rating (e.g. 3.9 → 3 full + 90% of the 4th)
export function Stars({ rating, size = 22 }) {
  return (
    <span className="relative inline-flex" role="img" aria-label={`Rated ${rating} out of 5`}>
      <span className="flex gap-1 text-line">
        {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={size} fill="currentColor" strokeWidth={0} />)}
      </span>
      <span className="absolute inset-0 flex gap-1 overflow-hidden text-brass" style={{ width: `${(rating / 5) * 100}%` }}>
        {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={size} fill="currentColor" strokeWidth={0} className="shrink-0" />)}
      </span>
    </span>
  )
}

function GoogleG({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  )
}

// Home page section: real rating summary with links to Google
export default function Reviews() {
  return (
    <section className="py-24 md:py-32 border-t border-line">
      <div className="container-x grid lg:grid-cols-12 gap-12 items-center">
        <Reveal className="lg:col-span-6">
          <p className="eyebrow mb-5">05 — Reviews</p>
          <h2 className="display text-4xl md:text-6xl">What our customers say.</h2>
          <p className="mt-6 text-lg text-muted leading-relaxed max-w-lg">
            Read honest reviews from our customers on Google. Had a cut with us? We’d love to hear how it went.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={reviews.googleLink} target="_blank" rel="noopener noreferrer" className="btn-dark">
              Read reviews on Google <ArrowUpRight size={16} />
            </a>
            <a href={reviews.googleLink} target="_blank" rel="noopener noreferrer" className="btn-outline">
              <PenLine size={16} /> Write a review
            </a>
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-5 lg:col-start-8">
          <a
            href={reviews.googleLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-3xl bg-paper-2/60 border border-line p-8 md:p-10 hover:border-ink transition-colors"
          >
            <div className="flex items-center gap-2 text-sm font-semibold">
              <GoogleG /> Google reviews
            </div>
            <div className="mt-6 flex items-end gap-5">
              <span className="font-display text-8xl leading-none">{reviews.rating.toFixed(1)}</span>
              <span className="pb-2">
                <Stars rating={reviews.rating} />
                <span className="block mt-2 text-sm text-muted">out of 5</span>
              </span>
            </div>
            <p className="mt-6 pt-6 border-t border-line text-muted">
              Based on <span className="text-ink font-semibold">{reviews.count} reviews</span> on {reviews.sources}.
            </p>
            <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold group-hover:text-brass transition-colors">
              See all reviews <ArrowUpRight size={15} />
            </p>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
