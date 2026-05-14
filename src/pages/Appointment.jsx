import { motion } from 'framer-motion'
import AppointmentForm from '../components/AppointmentForm'
import { slideUp } from '../lib/animations'

/**
 * Page Rendez-vous avec formulaire premium.
 */
export default function Appointment() {
  return (
    <div className="bg-linear-to-b from-eneo-muted/50 to-white min-h-[60vh]">
      <section className="border-b border-eneo-navy/5 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 lg:px-8 md:py-16">
          <motion.div variants={slideUp} initial="hidden" animate="visible">
            <h1 className="text-3xl md:text-4xl font-bold text-eneo-navy tracking-tight">Prendre rendez-vous</h1>
            <p className="mt-3 max-w-2xl text-eneo-navy/70 leading-relaxed">
              Remplissez le formulaire ci-dessous. Un conseiller vous rappellera pour confirmer le créneau et répondre
              à vos questions. Les données sont transmises de façon sécurisée à notre API (à connecter côté serveur).
            </p>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 md:px-6 lg:px-8 md:py-16">
        <div className="grid gap-10 lg:grid-cols-5 lg:gap-12 items-start">
          <motion.aside
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 rounded-3xl bg-eneo-navy text-white p-8 shadow-xl"
          >
            <h2 className="text-xl font-bold">Consultation gratuite</h2>
            <p className="mt-3 text-sm text-white/80 leading-relaxed">
              Premier échange sans engagement pour analyser vos besoins et vous proposer une couverture cohérente avec
              votre budget.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-white/85">
              <li className="flex gap-2">
                <span className="text-eneo-accent font-bold">✓</span> Réponse sous 24 h ouvrées en moyenne
              </li>
              <li className="flex gap-2">
                <span className="text-eneo-accent font-bold">✓</span> Conseiller dédié selon votre dossier
              </li>
              <li className="flex gap-2">
                <span className="text-eneo-accent font-bold">✓</span> Rappel à la date et l’heure choisies
              </li>
            </ul>
          </motion.aside>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="lg:col-span-3 rounded-3xl border border-eneo-navy/8 bg-white p-6 md:p-8 shadow-eneo-card"
          >
            <AppointmentForm />
          </motion.div>
        </div>
      </section>
    </div>
  )
}
