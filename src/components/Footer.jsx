import { Link } from 'react-router-dom'
import { FaFacebookF, FaLinkedinIn } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { liensNavigation } from '../data/navigation'
import { coordonneesEntreprise } from '../data/contactInfo'

const iconReseau = {
  linkedin: FaLinkedinIn,
  facebook: FaFacebookF,
  twitter: FaXTwitter,
}

/**
 * Pied de page avec liens et coordonnées.
 */
export default function Footer() {
  const annee = new Date().getFullYear()

  return (
    <footer className="bg-eneo-navy text-white mt-auto">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 lg:px-8 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Link to="/" className="inline-flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-eneo-primary font-bold text-sm">
              EA
            </span>
            <span className="font-bold text-lg">
              Eneo <span className="text-eneo-accent">Assurance</span>
            </span>
          </Link>
          <p className="mt-4 text-sm text-white/75 leading-relaxed max-w-xs">
            {coordonneesEntreprise.description}
          </p>
          <div className="mt-5 flex gap-2">
            {coordonneesEntreprise.reseaux.map((r) => {
              const Icon = iconReseau[r.id] || FaFacebookF
              return (
                <a
                  key={r.id}
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-eneo-primary"
                  aria-label={r.label}
                >
                  <Icon className="h-4 w-4" />
                </a>
              )
            })}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90">
            Liens rapides
          </h3>
          <ul className="mt-4 space-y-2">
            {liensNavigation.map((lien) => (
              <li key={lien.to}>
                <Link
                  to={lien.to}
                  className="text-sm text-white/70 hover:text-eneo-accent transition"
                >
                  {lien.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            <li>
              <span className="text-white/50 block text-xs uppercase">Téléphone</span>
              <a href={`tel:${coordonneesEntreprise.telephone.replace(/\s/g, '')}`} className="hover:text-eneo-accent">
                {coordonneesEntreprise.telephone}
              </a>
            </li>
            <li>
              <span className="text-white/50 block text-xs uppercase">Email</span>
              <a href={`mailto:${coordonneesEntreprise.email}`} className="hover:text-eneo-accent break-all">
                {coordonneesEntreprise.email}
              </a>
            </li>
            <li>
              <span className="text-white/50 block text-xs uppercase">Adresse</span>
              {coordonneesEntreprise.adresse}
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90">Horaires</h3>
          <p className="mt-4 text-sm text-white/75 leading-relaxed">{coordonneesEntreprise.horaires}</p>
          <Link
            to="/rendez-vous"
            className="mt-6 inline-flex rounded-xl bg-eneo-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-white hover:text-eneo-primary transition"
          >
            Prendre rendez-vous
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-5 md:px-6 lg:px-8 flex flex-col sm:flex-row justify-between gap-2 text-xs text-white/55">
          <p>
            © {annee} {coordonneesEntreprise.nom}. Tous droits réservés.
          </p>
          <p className="sm:text-right">Conçu pour inspirer confiance et sérénité.</p>
        </div>
      </div>
    </footer>
  )
}
