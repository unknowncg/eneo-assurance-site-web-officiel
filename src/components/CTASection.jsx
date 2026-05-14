import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { slideUp, viewportOnce } from '../lib/animations'

/**
 * Bloc d’appel à l’action marketing (ex. consultation gratuite).
 */
export default function CTASection({
  badge,
  titre,
  description,
  labelBouton,
  to,
  className = '',
}) {
  return (
    <motion.section
      className={`relative overflow-hidden rounded-3xl bg-linear-to-br from-eneo-navy via-eneo-navy to-eneo-primary px-6 py-12 md:px-12 md:py-16 text-white shadow-eneo-card ${className}`}
      variants={slideUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" aria-hidden />
      <div className="absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-eneo-accent/20 blur-3xl" aria-hidden />
      <div className="relative max-w-2xl">
        {badge ? (
          <span className="inline-flex items-center rounded-full bg-eneo-accent/25 px-3 py-1 text-xs font-semibold text-eneo-accent ring-1 ring-eneo-accent/40 mb-4">
            {badge}
          </span>
        ) : null}
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{titre}</h2>
        <p className="mt-3 text-white/85 text-base md:text-lg leading-relaxed">{description}</p>
        <Link
          to={to}
          className="mt-8 inline-flex items-center justify-center rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-eneo-primary shadow-lg transition hover:bg-eneo-muted hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-eneo-navy"
        >
          {labelBouton}
        </Link>
      </div>
    </motion.section>
  )
}
