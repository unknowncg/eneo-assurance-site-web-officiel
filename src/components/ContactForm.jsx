import { useState } from 'react'
import { envoyerMessageContact } from '../services/api'
import { useSoumissionFormulaire } from '../hooks/useSoumissionFormulaire'

const vide = { nom: '', email: '', telephone: '', sujet: '', message: '' }

function estEmailValide(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
}

function estTelephoneValide(v) {
  return v.replace(/\D/g, '').length >= 8
}

/**
 * Formulaire de contact prêt pour intégration API (envoi email côté serveur).
 */
export default function ContactForm() {
  const [formulaire, setFormulaire] = useState(vide)
  const [erreurs, setErreurs] = useState({})

  const { etat, messageErreur, soumettre, reinitialiser } = useSoumissionFormulaire(envoyerMessageContact)

  function valider() {
    const e = {}
    if (!formulaire.nom.trim()) e.nom = 'Le nom est obligatoire.'
    if (!formulaire.email.trim()) e.email = 'L’email est obligatoire.'
    else if (!estEmailValide(formulaire.email)) e.email = 'Format d’email invalide.'
    if (!formulaire.telephone.trim()) e.telephone = 'Le téléphone est obligatoire.'
    else if (!estTelephoneValide(formulaire.telephone)) e.telephone = 'Téléphone invalide.'
    if (!formulaire.sujet.trim()) e.sujet = 'Le sujet est obligatoire.'
    if (!formulaire.message.trim()) e.message = 'Le message est obligatoire.'
    setErreurs(e)
    return Object.keys(e).length === 0
  }

  async function handleSubmit(ev) {
    ev.preventDefault()
    if (!valider()) return
    await soumettre({
      nom: formulaire.nom.trim(),
      email: formulaire.email.trim(),
      telephone: formulaire.telephone.trim(),
      sujet: formulaire.sujet.trim(),
      message: formulaire.message.trim(),
    })
  }

  if (etat === 'success') {
    return (
      <div className="rounded-2xl border border-eneo-accent/40 bg-eneo-accent/10 p-8 text-center">
        <p className="text-lg font-semibold text-eneo-navy">Message envoyé</p>
        <p className="mt-2 text-sm text-eneo-navy/75">
          Merci pour votre message. Notre équipe vous répondra dans les plus brefs délais.
        </p>
        <button
          type="button"
          onClick={() => {
            reinitialiser()
            setFormulaire(vide)
            setErreurs({})
          }}
          className="mt-6 rounded-xl bg-eneo-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-eneo-navy transition"
        >
          Envoyer un autre message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <label htmlFor="ct-nom" className="block text-sm font-medium text-eneo-navy mb-1.5">
          Nom <span className="text-red-600">*</span>
        </label>
        <input
          id="ct-nom"
          type="text"
          value={formulaire.nom}
          onChange={(e) => setFormulaire((f) => ({ ...f, nom: e.target.value }))}
          className="w-full rounded-xl border border-eneo-navy/15 px-4 py-3 text-sm outline-none focus:border-eneo-primary focus:ring-2 focus:ring-eneo-primary/20"
        />
        {erreurs.nom ? <p className="mt-1 text-xs text-red-600">{erreurs.nom}</p> : null}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="ct-email" className="block text-sm font-medium text-eneo-navy mb-1.5">
            Email <span className="text-red-600">*</span>
          </label>
          <input
            id="ct-email"
            type="email"
            value={formulaire.email}
            onChange={(e) => setFormulaire((f) => ({ ...f, email: e.target.value }))}
            className="w-full rounded-xl border border-eneo-navy/15 px-4 py-3 text-sm outline-none focus:border-eneo-primary focus:ring-2 focus:ring-eneo-primary/20"
          />
          {erreurs.email ? <p className="mt-1 text-xs text-red-600">{erreurs.email}</p> : null}
        </div>
        <div>
          <label htmlFor="ct-tel" className="block text-sm font-medium text-eneo-navy mb-1.5">
            Téléphone <span className="text-red-600">*</span>
          </label>
          <input
            id="ct-tel"
            type="tel"
            value={formulaire.telephone}
            onChange={(e) => setFormulaire((f) => ({ ...f, telephone: e.target.value }))}
            className="w-full rounded-xl border border-eneo-navy/15 px-4 py-3 text-sm outline-none focus:border-eneo-primary focus:ring-2 focus:ring-eneo-primary/20"
          />
          {erreurs.telephone ? <p className="mt-1 text-xs text-red-600">{erreurs.telephone}</p> : null}
        </div>
      </div>
      <div>
        <label htmlFor="ct-sujet" className="block text-sm font-medium text-eneo-navy mb-1.5">
          Sujet <span className="text-red-600">*</span>
        </label>
        <input
          id="ct-sujet"
          type="text"
          value={formulaire.sujet}
          onChange={(e) => setFormulaire((f) => ({ ...f, sujet: e.target.value }))}
          className="w-full rounded-xl border border-eneo-navy/15 px-4 py-3 text-sm outline-none focus:border-eneo-primary focus:ring-2 focus:ring-eneo-primary/20"
        />
        {erreurs.sujet ? <p className="mt-1 text-xs text-red-600">{erreurs.sujet}</p> : null}
      </div>
      <div>
        <label htmlFor="ct-msg" className="block text-sm font-medium text-eneo-navy mb-1.5">
          Message <span className="text-red-600">*</span>
        </label>
        <textarea
          id="ct-msg"
          rows={5}
          value={formulaire.message}
          onChange={(e) => setFormulaire((f) => ({ ...f, message: e.target.value }))}
          className="w-full rounded-xl border border-eneo-navy/15 px-4 py-3 text-sm outline-none focus:border-eneo-primary focus:ring-2 focus:ring-eneo-primary/20 resize-y min-h-[120px]"
        />
        {erreurs.message ? <p className="mt-1 text-xs text-red-600">{erreurs.message}</p> : null}
      </div>

      {etat === 'error' ? (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{messageErreur}</div>
      ) : null}

      <button
        type="submit"
        disabled={etat === 'loading'}
        className="w-full rounded-xl bg-eneo-primary py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-eneo-navy disabled:opacity-60"
      >
        {etat === 'loading' ? 'Envoi…' : 'Envoyer le message'}
      </button>
    </form>
  )
}
