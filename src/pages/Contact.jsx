import { motion } from 'framer-motion'
import { FaFacebookF, FaLinkedinIn } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import ContactForm from '../components/ContactForm'
import { coordonneesEntreprise } from '../data/contactInfo'
import { slideUp } from '../lib/animations'

const iconReseau = {
  linkedin: FaLinkedinIn,
  facebook: FaFacebookF,
  twitter: FaXTwitter,
}

/** URL iframe placeholder — remplacer par l’embed Google Maps de votre adresse réelle. */
const CARTE_PLACEHOLDER =
  'https://maps.google.com/maps?q=Brazzaville%2C%20Congo&t=&z=12&ie=UTF8&iwloc=&output=embed'

/**
 * Page Contact : formulaire, coordonnées, carte, horaires.
 */
export default function Contact() {
  return (
    <div className="bg-linear-to-b from-eneo-muted/40 to-white">
      <section className="border-b border-eneo-navy/5 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 lg:px-8 md:py-16">
          <motion.div variants={slideUp} initial="hidden" animate="visible">
            <h1 className="text-3xl md:text-4xl font-bold text-eneo-navy tracking-tight">Contact</h1>
            <p className="mt-3 max-w-2xl text-eneo-navy/70 leading-relaxed">
              Une question, un devis ou un partenariat ? Écrivez-nous via le formulaire. Le message est envoyé à notre
              API backend (configuration dans le fichier d’environnement).
            </p>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 md:px-6 lg:px-8 md:py-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="rounded-3xl border border-eneo-navy/8 bg-white p-6 md:p-8 shadow-eneo-card h-fit">
            <h2 className="text-lg font-bold text-eneo-navy">Envoyer un message</h2>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>

          <div className="space-y-8">
            <div className="rounded-3xl border border-eneo-navy/8 bg-white p-6 md:p-8 shadow-eneo-card">
              <h2 className="text-lg font-bold text-eneo-navy">Coordonnées</h2>
              <ul className="mt-4 space-y-4 text-sm text-eneo-navy/80">
                <li>
                  <span className="text-xs font-semibold uppercase text-eneo-navy/45">Téléphone</span>
                  <a
                    href={`tel:${coordonneesEntreprise.telephone.replace(/\s/g, '')}`}
                    className="mt-1 block font-medium text-eneo-primary hover:underline"
                  >
                    {coordonneesEntreprise.telephone}
                  </a>
                </li>
                <li>
                  <span className="text-xs font-semibold uppercase text-eneo-navy/45">Email</span>
                  <a href={`mailto:${coordonneesEntreprise.email}`} className="mt-1 block font-medium text-eneo-primary hover:underline break-all">
                    {coordonneesEntreprise.email}
                  </a>
                </li>
                <li>
                  <span className="text-xs font-semibold uppercase text-eneo-navy/45">Adresse</span>
                  <p className="mt-1 font-medium text-eneo-navy">{coordonneesEntreprise.adresse}</p>
                </li>
              </ul>

              <h3 className="mt-8 text-sm font-bold text-eneo-navy">Horaires d’ouverture</h3>
              <p className="mt-2 text-sm text-eneo-navy/75 leading-relaxed">{coordonneesEntreprise.horaires}</p>

              <h3 className="mt-8 text-sm font-bold text-eneo-navy">Réseaux sociaux</h3>
              <div className="mt-3 flex gap-2">
                {coordonneesEntreprise.reseaux.map((r) => {
                  const Icon = iconReseau[r.id] || FaFacebookF
                  return (
                    <a
                      key={r.id}
                      href={r.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-eneo-muted text-eneo-navy transition hover:bg-eneo-primary hover:text-white"
                      aria-label={r.label}
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  )
                })}
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-eneo-navy/8 shadow-eneo-card aspect-video bg-eneo-muted">
              <iframe
                title="Carte — emplacement Eneo Assurance (placeholder)"
                src={CARTE_PLACEHOLDER}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
