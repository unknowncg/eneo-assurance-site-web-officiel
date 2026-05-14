import { useMemo, useState } from 'react'
import { DayPicker } from 'react-day-picker'
import { fr } from 'react-day-picker/locale'
import { envoyerRendezVous } from '../services/api'
import { useSoumissionFormulaire } from '../hooks/useSoumissionFormulaire'
import { services } from '../data/services'

const champsVides = {
  nom: '',
  prenom: '',
  telephone: '',
  email: '',
  typeAssurance: '',
  heure: '',
  message: '',
}

function estEmailValide(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
}

function estTelephoneValide(v) {
  const chiffres = v.replace(/\D/g, '')
  return chiffres.length >= 8
}

function debutJournee(date) {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  return d
}

/**
 * Formulaire de prise de rendez-vous avec calendrier et validation.
 */
export default function AppointmentForm() {
  const [dateSelectionnee, setDateSelectionnee] = useState(undefined)
  const [formulaire, setFormulaire] = useState(champsVides)
  const [erreurs, setErreurs] = useState({})

  const { etat, messageErreur, soumettre, reinitialiser } = useSoumissionFormulaire(envoyerRendezVous)

  const creneaux = useMemo(() => {
    const liste = []
    for (let h = 8; h <= 17; h++) {
      for (const m of [0, 30]) {
        if (h === 17 && m === 30) break
        const hh = String(h).padStart(2, '0')
        const mm = String(m).padStart(2, '0')
        liste.push(`${hh}:${mm}`)
      }
    }
    return liste
  }, [])

  function valider() {
    const e = {}
    if (!formulaire.nom.trim()) e.nom = 'Le nom est obligatoire.'
    if (!formulaire.prenom.trim()) e.prenom = 'Le prénom est obligatoire.'
    if (!formulaire.telephone.trim()) e.telephone = 'Le téléphone est obligatoire.'
    else if (!estTelephoneValide(formulaire.telephone))
      e.telephone = 'Numéro de téléphone invalide (minimum 8 chiffres).'
    if (!formulaire.email.trim()) e.email = 'L’email est obligatoire.'
    else if (!estEmailValide(formulaire.email)) e.email = 'Format d’email invalide.'
    if (!formulaire.typeAssurance) e.typeAssurance = 'Choisissez un type d’assurance.'
    if (!dateSelectionnee) e.date = 'Choisissez une date.'
    if (!formulaire.heure) e.heure = 'Choisissez une heure.'
    setErreurs(e)
    return Object.keys(e).length === 0
  }

  async function handleSubmit(ev) {
    ev.preventDefault()
    if (!valider()) return

    const dateIso = `${dateSelectionnee.getFullYear()}-${String(dateSelectionnee.getMonth() + 1).padStart(2, '0')}-${String(dateSelectionnee.getDate()).padStart(2, '0')}`

    await soumettre({
      nom: formulaire.nom.trim(),
      prenom: formulaire.prenom.trim(),
      telephone: formulaire.telephone.trim(),
      email: formulaire.email.trim(),
      typeAssurance: formulaire.typeAssurance,
      date: dateIso,
      heure: formulaire.heure,
      message: formulaire.message.trim(),
    })
  }

  if (etat === 'success') {
    return (
      <div className="rounded-2xl border border-eneo-accent/40 bg-eneo-accent/10 p-8 text-center">
        <p className="text-lg font-semibold text-eneo-navy">Demande enregistrée</p>
        <p className="mt-2 text-sm text-eneo-navy/75">
          Merci ! Nous vous recontactons très rapidement pour confirmer votre créneau.
        </p>
        <button
          type="button"
          onClick={() => {
            reinitialiser()
            setFormulaire(champsVides)
            setDateSelectionnee(undefined)
            setErreurs({})
          }}
          className="mt-6 rounded-xl bg-eneo-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-eneo-navy transition"
        >
          Nouvelle demande
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="rdv-nom" className="block text-sm font-medium text-eneo-navy mb-1.5">
            Nom <span className="text-red-600">*</span>
          </label>
          <input
            id="rdv-nom"
            type="text"
            autoComplete="family-name"
            value={formulaire.nom}
            onChange={(e) => setFormulaire((f) => ({ ...f, nom: e.target.value }))}
            className="w-full rounded-xl border border-eneo-navy/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-eneo-primary focus:ring-2 focus:ring-eneo-primary/20"
          />
          {erreurs.nom ? <p className="mt-1 text-xs text-red-600">{erreurs.nom}</p> : null}
        </div>
        <div>
          <label htmlFor="rdv-prenom" className="block text-sm font-medium text-eneo-navy mb-1.5">
            Prénom <span className="text-red-600">*</span>
          </label>
          <input
            id="rdv-prenom"
            type="text"
            autoComplete="given-name"
            value={formulaire.prenom}
            onChange={(e) => setFormulaire((f) => ({ ...f, prenom: e.target.value }))}
            className="w-full rounded-xl border border-eneo-navy/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-eneo-primary focus:ring-2 focus:ring-eneo-primary/20"
          />
          {erreurs.prenom ? <p className="mt-1 text-xs text-red-600">{erreurs.prenom}</p> : null}
        </div>
        <div>
          <label htmlFor="rdv-tel" className="block text-sm font-medium text-eneo-navy mb-1.5">
            Téléphone <span className="text-red-600">*</span>
          </label>
          <input
            id="rdv-tel"
            type="tel"
            autoComplete="tel"
            value={formulaire.telephone}
            onChange={(e) => setFormulaire((f) => ({ ...f, telephone: e.target.value }))}
            className="w-full rounded-xl border border-eneo-navy/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-eneo-primary focus:ring-2 focus:ring-eneo-primary/20"
          />
          {erreurs.telephone ? <p className="mt-1 text-xs text-red-600">{erreurs.telephone}</p> : null}
        </div>
        <div>
          <label htmlFor="rdv-email" className="block text-sm font-medium text-eneo-navy mb-1.5">
            Email <span className="text-red-600">*</span>
          </label>
          <input
            id="rdv-email"
            type="email"
            autoComplete="email"
            value={formulaire.email}
            onChange={(e) => setFormulaire((f) => ({ ...f, email: e.target.value }))}
            className="w-full rounded-xl border border-eneo-navy/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-eneo-primary focus:ring-2 focus:ring-eneo-primary/20"
          />
          {erreurs.email ? <p className="mt-1 text-xs text-red-600">{erreurs.email}</p> : null}
        </div>
      </div>

      <div>
        <label htmlFor="rdv-type" className="block text-sm font-medium text-eneo-navy mb-1.5">
          Type d’assurance <span className="text-red-600">*</span>
        </label>
        <select
          id="rdv-type"
          value={formulaire.typeAssurance}
          onChange={(e) => setFormulaire((f) => ({ ...f, typeAssurance: e.target.value }))}
          className="w-full rounded-xl border border-eneo-navy/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-eneo-primary focus:ring-2 focus:ring-eneo-primary/20"
        >
          <option value="">— Sélectionnez —</option>
          {services.map((s) => (
            <option key={s.id} value={s.id}>
              {s.titre}
            </option>
          ))}
        </select>
        {erreurs.typeAssurance ? <p className="mt-1 text-xs text-red-600">{erreurs.typeAssurance}</p> : null}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <p className="text-sm font-medium text-eneo-navy mb-2">
            Date souhaitée <span className="text-red-600">*</span>
          </p>
          <div className="rounded-2xl border border-eneo-navy/10 bg-eneo-muted/50 p-3 flex justify-center">
            <DayPicker
              mode="single"
              selected={dateSelectionnee}
              onSelect={setDateSelectionnee}
              locale={fr}
              weekStartsOn={1}
              disabled={(date) => debutJournee(date) < debutJournee(new Date())}
              className="rdp-root"
            />
          </div>
          {erreurs.date ? <p className="mt-1 text-xs text-red-600">{erreurs.date}</p> : null}
        </div>
        <div>
          <label htmlFor="rdv-heure" className="block text-sm font-medium text-eneo-navy mb-1.5">
            Heure <span className="text-red-600">*</span>
          </label>
          <select
            id="rdv-heure"
            value={formulaire.heure}
            onChange={(e) => setFormulaire((f) => ({ ...f, heure: e.target.value }))}
            className="w-full rounded-xl border border-eneo-navy/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-eneo-primary focus:ring-2 focus:ring-eneo-primary/20"
          >
            <option value="">— Créneau —</option>
            {creneaux.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {erreurs.heure ? <p className="mt-1 text-xs text-red-600">{erreurs.heure}</p> : null}
          <p className="mt-4 text-xs text-eneo-navy/55">
            Les disponibilités sont confirmées par un conseiller après réception de votre demande.
          </p>
        </div>
      </div>

      <div>
        <label htmlFor="rdv-msg" className="block text-sm font-medium text-eneo-navy mb-1.5">
          Message (optionnel)
        </label>
        <textarea
          id="rdv-msg"
          rows={4}
          value={formulaire.message}
          onChange={(e) => setFormulaire((f) => ({ ...f, message: e.target.value }))}
          className="w-full rounded-xl border border-eneo-navy/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-eneo-primary focus:ring-2 focus:ring-eneo-primary/20 resize-y min-h-[100px]"
          placeholder="Précisez votre besoin ou vos questions…"
        />
      </div>

      {etat === 'error' ? (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{messageErreur}</div>
      ) : null}

      <button
        type="submit"
        disabled={etat === 'loading'}
        className="w-full rounded-xl bg-eneo-primary py-3.5 text-sm font-semibold text-white shadow-lg shadow-eneo-primary/25 transition hover:bg-eneo-navy disabled:opacity-60 disabled:pointer-events-none"
      >
        {etat === 'loading' ? 'Envoi en cours…' : 'Envoyer la demande'}
      </button>
    </form>
  )
}
