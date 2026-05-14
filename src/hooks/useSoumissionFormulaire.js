import { useCallback, useState } from 'react'

/**
 * Gestion générique d’une soumission async (chargement, succès, erreur).
 */
export function useSoumissionFormulaire(envoiAsync) {
  const [etat, setEtat] = useState('idle')
  const [messageErreur, setMessageErreur] = useState('')

  const soumettre = useCallback(
    async (donnees) => {
      setEtat('loading')
      setMessageErreur('')
      try {
        await envoiAsync(donnees)
        setEtat('success')
      } catch (e) {
        setEtat('error')
        const msg =
          e?.response?.data?.message ||
          e?.message ||
          'Une erreur est survenue. Veuillez réessayer ou nous contacter par téléphone.'
        setMessageErreur(typeof msg === 'string' ? msg : 'Erreur lors de l’envoi.')
      }
    },
    [envoiAsync],
  )

  const reinitialiser = useCallback(() => {
    setEtat('idle')
    setMessageErreur('')
  }, [])

  return { etat, messageErreur, soumettre, reinitialiser }
}
