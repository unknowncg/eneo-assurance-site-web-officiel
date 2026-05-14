import { motion } from 'framer-motion'
import { FaFacebookF, FaLinkedinIn } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'

/**
 * Carte membre d’équipe avec avatar placeholder et réseaux.
 */
export default function TeamCard({ membre, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="flex flex-col rounded-2xl border border-eneo-navy/8 bg-white p-6 text-center shadow-eneo-card transition hover:shadow-eneo-card-hover"
    >
      <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-2xl bg-linear-to-br from-eneo-primary to-eneo-navy text-2xl font-bold text-white shadow-inner">
        {membre.initiales}
      </div>
      <h3 className="mt-5 text-lg font-bold text-eneo-navy">{membre.nom}</h3>
      <p className="text-sm font-medium text-eneo-primary">{membre.role}</p>
      <p className="mt-3 text-sm text-eneo-navy/70 leading-relaxed">{membre.description}</p>
      <div className="mt-5 flex justify-center gap-2">
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-eneo-muted text-eneo-navy transition hover:bg-eneo-primary hover:text-white"
          aria-label={`LinkedIn de ${membre.nom}`}
        >
          <FaLinkedinIn className="h-3.5 w-3.5" />
        </a>
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-eneo-muted text-eneo-navy transition hover:bg-eneo-primary hover:text-white"
          aria-label={`Facebook de ${membre.nom}`}
        >
          <FaFacebookF className="h-3.5 w-3.5" />
        </a>
        <a
          href="https://x.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-eneo-muted text-eneo-navy transition hover:bg-eneo-primary hover:text-white"
          aria-label={`X de ${membre.nom}`}
        >
          <FaXTwitter className="h-3.5 w-3.5" />
        </a>
      </div>
    </motion.article>
  )
}
