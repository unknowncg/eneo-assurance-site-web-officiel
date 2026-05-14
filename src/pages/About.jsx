import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { HiHeart, HiLockClosed, HiSparkles, HiEye } from 'react-icons/hi'
import SectionTitle from '../components/SectionTitle'
import { jalonsEntreprise } from '../data/timeline'
import { fadeIn, slideUp, viewportOnce } from '../lib/animations'

const valeurs = [
  {
    id: 'confiance',
    titre: 'Confiance',
    texte: 'Des engagements tenus, une communication honnête et des contrats lisibles.',
    Icon: HiHeart,
  },
  {
    id: 'securite',
    titre: 'Sécurité',
    texte: 'Protection de vos données et de vos biens avec des standards élevés.',
    Icon: HiLockClosed,
  },
  {
    id: 'innovation',
    titre: 'Innovation',
    texte: 'Outils digitaux et parcours clients modernisés sans sacrifier la proximité humaine.',
    Icon: HiSparkles,
  },
  {
    id: 'transparence',
    titre: 'Transparence',
    texte: 'Explications claires des garanties, des exclusions et des tarifs.',
    Icon: HiEye,
  },
]

/**
 * Page À propos : mission, vision, valeurs, timeline.
 */
export default function About() {
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-linear-to-br from-eneo-navy via-eneo-navy to-eneo-primary text-white">
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_30%_20%,white,transparent_50%)]" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-4 py-16 md:py-20 md:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-bold tracking-tight"
          >
            À propos d’Eneo Assurance
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 max-w-2xl text-lg text-white/85 leading-relaxed"
          >
            Nous sommes un acteur de référence qui combine culture assurance, exigence bancaire et agilité
            fintech pour vous offrir une expérience sereine.
          </motion.p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 md:px-6 lg:px-8 md:py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-start">
          <motion.div variants={slideUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
            <h2 className="text-2xl font-bold text-eneo-navy">Notre mission</h2>
            <p className="mt-4 text-eneo-navy/75 leading-relaxed">
              Démocratiser l’accès à des couvertures fiables et compréhensibles, en plaçant le client au centre de
              chaque décision : de la souscription au règlement des sinistres.
            </p>
          </motion.div>
          <motion.div variants={slideUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
            <h2 className="text-2xl font-bold text-eneo-navy">Notre vision</h2>
            <p className="mt-4 text-eneo-navy/75 leading-relaxed">
              Devenir la marque d’assurance premium de référence en Afrique centrale, reconnue pour son innovation,
              son éthique et la qualité de son accompagnement sur le long terme.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-eneo-muted/60 border-y border-eneo-navy/5">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 lg:px-8 md:py-20">
          <SectionTitle
            align="center"
            surtitre="Culture d’entreprise"
            titre="Nos valeurs"
            description="Quatre piliers qui guident nos équipes au quotidien."
          />
          <div className="grid gap-6 sm:grid-cols-2">
            {valeurs.map((v, i) => (
              <motion.article
                key={v.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ delay: i * 0.06 }}
                className="rounded-2xl border border-eneo-navy/8 bg-white p-6 shadow-eneo-card hover:shadow-eneo-card-hover transition"
              >
                <v.Icon className="h-8 w-8 text-eneo-primary mb-3" />
                <h3 className="text-lg font-bold text-eneo-navy">{v.titre}</h3>
                <p className="mt-2 text-sm text-eneo-navy/70 leading-relaxed">{v.texte}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 md:px-6 lg:px-8 md:py-20">
        <SectionTitle
          surtitre="Histoire"
          titre="Notre parcours"
          description="Quelques jalons marquants de la croissance d’Eneo Assurance."
        />
        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-[11px] md:left-4 top-0 bottom-0 w-0.5 bg-eneo-primary/25" aria-hidden />
          <ul className="space-y-10">
            {jalonsEntreprise.map((j, i) => (
              <motion.li
                key={j.annee}
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="relative pl-10 md:pl-14"
              >
                <span className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-eneo-primary text-[10px] font-bold text-white ring-4 ring-white">
                  {i + 1}
                </span>
                <p className="text-sm font-semibold text-eneo-primary">{j.annee}</p>
                <h3 className="text-lg font-bold text-eneo-navy mt-1">{j.titre}</h3>
                <p className="mt-2 text-sm text-eneo-navy/70 leading-relaxed">{j.texte}</p>
              </motion.li>
            ))}
          </ul>
        </div>
        <div className="mt-12 text-center">
          <Link
            to="/contact"
            className="inline-flex rounded-xl bg-eneo-primary px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-eneo-navy transition"
          >
            Échanger avec nous
          </Link>
        </div>
      </section>
    </div>
  )
}
