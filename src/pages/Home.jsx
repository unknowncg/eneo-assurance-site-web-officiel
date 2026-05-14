import { motion } from 'framer-motion'
import { HiLightningBolt, HiUserGroup, HiShieldCheck, HiChatAlt2 } from 'react-icons/hi'
import Hero from '../components/Hero'
import SectionTitle from '../components/SectionTitle'
import ServiceCard from '../components/ServiceCard'
import TeamCard from '../components/TeamCard'
import TestimonialSlider from '../components/TestimonialSlider'
import CTASection from '../components/CTASection'
import { services } from '../data/services'
import { equipe } from '../data/team'
import { temoignages } from '../data/testimonials'
import { avantages, statistiques } from '../data/whyUs'
import { fadeIn, slideUp, staggerContainer, staggerItem, viewportOnce } from '../lib/animations'
import { useCompteurAnime } from '../hooks/useCompteurAnime'

const iconesAvantages = {
  assistance: HiLightningBolt,
  pro: HiUserGroup,
  protection: HiShieldCheck,
  support: HiChatAlt2,
}

function CompteurStat({ stat }) {
  const { ref, valeur } = useCompteurAnime(stat.valeur, { dureeMs: 1800 })
  return (
    <div ref={ref} className="rounded-2xl border border-eneo-navy/8 bg-white p-6 text-center shadow-eneo-card">
      <p className="text-3xl md:text-4xl font-bold text-eneo-primary tabular-nums">
        {valeur}
        {stat.suffixe}
      </p>
      <p className="mt-2 text-sm text-eneo-navy/70">{stat.label}</p>
    </div>
  )
}

/**
 * Page d’accueil : hero, services, avantages, équipe, CTA, témoignages.
 */
export default function Home() {
  return (
    <>
      <Hero />

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:px-8 md:py-20">
        <SectionTitle
          surtitre="Nos offres"
          titre="Des assurances pensées pour vous"
          description="Des formules claires, des conseillers disponibles et un parcours de souscription simplifié, du particulier à l’entreprise."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((s, i) => (
            <motion.div key={s.id} variants={staggerItem}>
              <ServiceCard service={s} index={i} />
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="bg-eneo-muted/80 border-y border-eneo-navy/5">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:px-8 md:py-20">
          <SectionTitle
            surtitre="Engagement"
            titre="Pourquoi nous choisir"
            description="Une approche premium : expertise, réactivité et transparence à chaque étape."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-14">
            {avantages.map((a, i) => {
              const Icon = iconesAvantages[a.id] || HiShieldCheck
              return (
                <motion.div
                  key={a.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportOnce}
                  transition={{ delay: i * 0.08, duration: 0.45 }}
                  className="rounded-2xl border border-white bg-white p-6 shadow-eneo-card transition hover:-translate-y-1 hover:shadow-eneo-card-hover"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-eneo-primary/10 text-eneo-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-bold text-eneo-navy">{a.titre}</h3>
                  <p className="mt-2 text-sm text-eneo-navy/70 leading-relaxed">{a.description}</p>
                </motion.div>
              )
            })}
          </div>
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {statistiques.map((stat) => (
              <CompteurStat key={stat.id} stat={stat} />
            ))}
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:px-8 md:py-20">
        <SectionTitle
          surtitre="Équipe"
          titre="Les visages d’Eneo Assurance"
          description="Une direction engagée pour bâtir une relation de confiance durable avec nos clients."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {equipe.map((m, i) => (
            <TeamCard key={m.id} membre={m} index={i} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 md:px-6 lg:px-8 md:pb-20">
        <CTASection
          badge="100 % gratuit"
          titre="Consultation téléphonique gratuite"
          description="Expliquez-nous votre situation : un conseiller vous oriente vers la meilleure couverture, sans engagement."
          labelBouton="Réserver mon appel"
          to="/rendez-vous"
        />
      </section>

      <section className="bg-linear-to-b from-eneo-muted/50 to-white border-t border-eneo-navy/5">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:px-8 md:py-20">
          <SectionTitle
            surtitre="Témoignages"
            titre="Ils nous font confiance"
            description="La satisfaction de nos assurés est notre meilleure preuve de qualité."
          />
          <motion.div
            variants={slideUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <TestimonialSlider temoignages={temoignages} />
          </motion.div>
        </div>
      </section>
    </>
  )
}
