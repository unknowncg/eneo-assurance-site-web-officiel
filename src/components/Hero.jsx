import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { staggerContainer, staggerItem } from '../lib/animations'

/**
 * Illustration abstraite assurance / protection (SVG inline).
 */
function IllustrationHero() {
  return (
    <svg
      viewBox="0 0 480 360"
      className="w-full max-w-lg drop-shadow-xl"
      aria-hidden
    >
      <defs>
        <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1d4ed8" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
        <linearGradient id="g2" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0f172a" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <rect x="40" y="48" width="400" height="260" rx="28" fill="url(#g2)" />
      <rect x="72" y="88" width="336" height="200" rx="20" fill="white" stroke="#e2e8f0" strokeWidth="2" />
      <path
        d="M120 200 L180 140 L240 200 L360 120"
        fill="none"
        stroke="url(#g1)"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="180" cy="140" r="16" fill="#1d4ed8" />
      <circle cx="240" cy="200" r="16" fill="#10b981" />
      <rect x="100" y="228" width="120" height="10" rx="5" fill="#cbd5e1" />
      <rect x="100" y="248" width="200" height="8" rx="4" fill="#e2e8f0" />
      <rect x="100" y="264" width="160" height="8" rx="4" fill="#e2e8f0" />
    </svg>
  )
}

/**
 * Section héro pleine largeur avec CTA et animations.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-eneo-muted via-white to-blue-50/60">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-eneo-primary/12 via-transparent to-transparent" />
      <div className="absolute top-24 left-10 h-72 w-72 rounded-full bg-eneo-primary/10 blur-3xl" aria-hidden />
      <div className="absolute bottom-10 right-0 h-64 w-64 rounded-full bg-eneo-accent/15 blur-3xl" aria-hidden />

      <div className="relative mx-auto max-w-6xl px-4 py-16 md:px-6 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-xl"
          >
            <motion.p
              variants={staggerItem}
              className="text-sm font-semibold uppercase tracking-wider text-eneo-primary"
            >
              Assurance premium
            </motion.p>
            <motion.h1
              variants={staggerItem}
              className="mt-3 text-4xl font-bold tracking-tight text-eneo-navy sm:text-5xl lg:text-[3.25rem] leading-[1.1]"
            >
              Votre sécurité,{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-eneo-primary to-eneo-accent">
                notre priorité.
              </span>
            </motion.h1>
            <motion.p
              variants={staggerItem}
              className="mt-6 text-lg text-eneo-navy/75 leading-relaxed"
            >
              Eneo Assurance vous accompagne avec des solutions claires, une équipe à l’écoute et des garanties
              adaptées à votre vie, votre famille et votre entreprise.
            </motion.p>
            <motion.div variants={staggerItem} className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/rendez-vous"
                className="inline-flex items-center justify-center rounded-xl bg-eneo-primary px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-eneo-primary/30 transition hover:bg-eneo-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-eneo-primary focus-visible:ring-offset-2"
              >
                Prendre rendez-vous
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center rounded-xl border-2 border-eneo-navy/15 bg-white px-6 py-3.5 text-sm font-semibold text-eneo-navy transition hover:border-eneo-primary hover:text-eneo-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-eneo-primary focus-visible:ring-offset-2"
              >
                Nos services
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:justify-end"
          >
            <IllustrationHero />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
