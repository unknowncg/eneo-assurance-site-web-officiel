import { motion } from 'framer-motion'
import { TbShieldCheck } from 'react-icons/tb'
import { MdDirectionsCar, MdFlightTakeoff, MdHome, MdSchool } from 'react-icons/md'
import { FaHeartbeat } from 'react-icons/fa'

const iconesParCle = {
  shield: TbShieldCheck,
  health: FaHeartbeat,
  school: MdSchool,
  home: MdHome,
  plane: MdFlightTakeoff,
  car: MdDirectionsCar,
}

/**
 * Carte service avec survol animé.
 */
export default function ServiceCard({ service, index = 0 }) {
  const Icon = iconesParCle[service.iconKey] || TbShieldCheck

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col rounded-2xl border border-eneo-navy/8 bg-white p-6 shadow-eneo-card transition-shadow duration-300 hover:shadow-eneo-card-hover"
    >
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-eneo-primary/10 text-eneo-primary transition group-hover:bg-eneo-primary group-hover:text-white">
        <Icon className="h-6 w-6" aria-hidden />
      </div>
      <h3 className="text-lg font-bold text-eneo-navy tracking-tight">{service.titre}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-eneo-navy/70">{service.description}</p>
      <div className="mt-4 h-1 w-0 rounded-full bg-linear-to-r from-eneo-primary to-eneo-accent transition-all duration-300 group-hover:w-full" />
    </motion.article>
  )
}
