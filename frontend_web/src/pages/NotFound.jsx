import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import usePageTitle from '../usePageTitle'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <section className="relative grain">
      <div className="container-x relative py-32 md:py-44 text-center">
        <p className="eyebrow mb-6">Error 404</p>
        <h1 className="display text-6xl md:text-8xl">This page took a <em className="font-normal text-brass">short cut.</em></h1>
        <p className="mt-6 text-muted text-lg">The page you’re looking for doesn’t exist or has moved.</p>
        <Link to="/" className="btn-dark mt-10"><ArrowLeft size={16} /> Back to home</Link>
      </div>
    </section>
  )
}
