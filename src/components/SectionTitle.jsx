import { motion } from 'framer-motion'
import { fadeIn, viewportOnce } from '../lib/animations'

/**
 * Titre de section réutilisable avec surtitre optionnel.
 */
export default function SectionTitle({
  surtitre,
  titre,
  description,
  align = 'center',
  className = '',
}) {
  const alignClass =
    align === 'left' ? 'text-left mx-0' : 'text-center mx-auto max-w-3xl'

  return (
    <motion.div
      className={`mb-10 md:mb-14 ${alignClass} ${className}`}
      variants={fadeIn}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {surtitre ? (
        <p className="text-sm font-semibold uppercase tracking-wider text-eneo-primary mb-2">
          {surtitre}
        </p>
      ) : null}
      <h2 className="text-3xl md:text-4xl font-bold text-eneo-navy tracking-tight">{titre}</h2>
      {description ? (
        <p className="mt-4 text-base md:text-lg text-eneo-navy/70 leading-relaxed">{description}</p>
      ) : null}
    </motion.div>
  )
}
