import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle'
import ServiceCard from '../components/ServiceCard'
import { services } from '../data/services'
import { TbShieldCheck } from 'react-icons/tb'
import { MdDirectionsCar, MdFlightTakeoff, MdHome, MdSchool } from 'react-icons/md'
import { FaHeartbeat } from 'react-icons/fa'
import { slideUp, viewportOnce } from '../lib/animations'

const iconesParCle = {
  shield: TbShieldCheck,
  health: FaHeartbeat,
  school: MdSchool,
  home: MdHome,
  plane: MdFlightTakeoff,
  car: MdDirectionsCar,
}

/**
 * Page Services : détail de chaque assurance et CTA.
 */
export default function Services() {
  return (
    <div>
      <section className="bg-eneo-muted border-b border-eneo-navy/5">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 lg:px-8 md:py-18">
          <motion.div variants={slideUp} initial="hidden" animate="visible">
            <h1 className="text-3xl md:text-4xl font-bold text-eneo-navy tracking-tight">Nos assurances</h1>
            <p className="mt-4 max-w-2xl text-lg text-eneo-navy/70 leading-relaxed">
              Découvrez nos solutions pour protéger votre santé, vos biens et vos déplacements. Chaque offre peut être
              personnalisée avec l’aide d’un conseiller.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 md:px-6 lg:px-8">
        <SectionTitle
          align="left"
          surtitre="Vue d’ensemble"
          titre="Formules principales"
          description="Six familles de produits pour couvrir les besoins des particuliers et des professionnels."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-16">
          {services.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
        </div>

        <div className="space-y-12">
          {services.map((s, i) => {
            const Icon = iconesParCle[s.iconKey] || TbShieldCheck
            return (
              <motion.article
                key={`detail-${s.id}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ delay: Math.min(i * 0.05, 0.2) }}
                className="grid gap-8 rounded-3xl border border-eneo-navy/8 bg-white p-8 md:grid-cols-[auto_1fr] md:p-10 shadow-eneo-card"
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-eneo-primary/10 text-eneo-primary">
                  <Icon className="h-8 w-8" />
                </div>
                <div>
                  <h2 className="text-xl md:text-2xl font-bold text-eneo-navy">{s.titre}</h2>
                  <p className="mt-3 text-eneo-navy/75 leading-relaxed">{s.descriptionLongue}</p>
                  <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-eneo-primary">
                    Avantages clés
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {s.avantages.map((a) => (
                      <li key={a} className="flex gap-2 text-sm text-eneo-navy/80">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-eneo-accent" aria-hidden />
                        {a}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      to="/rendez-vous"
                      className="inline-flex rounded-xl bg-eneo-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-eneo-navy transition"
                    >
                      Prendre rendez-vous
                    </Link>
                    <Link
                      to="/contact"
                      className="inline-flex rounded-xl border border-eneo-navy/15 px-5 py-2.5 text-sm font-semibold text-eneo-navy hover:border-eneo-primary hover:text-eneo-primary transition"
                    >
                      Nous contacter
                    </Link>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </section>
    </div>
  )
}
