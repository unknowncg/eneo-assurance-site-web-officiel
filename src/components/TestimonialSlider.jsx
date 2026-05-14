import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi'
import { FaQuoteLeft } from 'react-icons/fa'

/**
 * Carrousel de témoignages avec transitions fluides.
 */
export default function TestimonialSlider({ temoignages: items }) {
  const [indexCourant, setIndexCourant] = useState(0)
  const total = items.length
  const precedent = () => setIndexCourant((i) => (i - 1 + total) % total)
  const suivant = () => setIndexCourant((i) => (i + 1) % total)

  const actif = items[indexCourant]

  return (
    <div className="relative mx-auto max-w-3xl rounded-3xl border border-eneo-navy/8 bg-white p-8 md:p-10 shadow-eneo-card">
      <FaQuoteLeft className="absolute top-8 left-8 h-8 w-8 text-eneo-primary/20 md:h-10 md:w-10" aria-hidden />

      <AnimatePresence mode="wait">
        <motion.div
          key={actif.id}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative pt-8 md:pt-6 pl-4 md:pl-8"
        >
          <blockquote className="text-lg md:text-xl font-medium text-eneo-navy leading-relaxed">
            « {actif.citation} »
          </blockquote>
          <footer className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <cite className="not-italic font-bold text-eneo-navy">{actif.auteur}</cite>
              <p className="text-sm text-eneo-navy/60">{actif.role}</p>
            </div>
            <div className="flex items-center gap-2">
              {items.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIndexCourant(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === indexCourant ? 'w-8 bg-eneo-primary' : 'w-2 bg-eneo-navy/20 hover:bg-eneo-navy/35'
                  }`}
                  aria-label={`Afficher le témoignage ${i + 1}`}
                />
              ))}
            </div>
          </footer>
        </motion.div>
      </AnimatePresence>

      <div className="mt-8 flex justify-end gap-2">
        <button
          type="button"
          onClick={precedent}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-eneo-navy/10 text-eneo-navy transition hover:bg-eneo-muted hover:border-eneo-primary/30"
          aria-label="Témoignage précédent"
        >
          <HiChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={suivant}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-eneo-navy/10 text-eneo-navy transition hover:bg-eneo-muted hover:border-eneo-primary/30"
          aria-label="Témoignage suivant"
        >
          <HiChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}
