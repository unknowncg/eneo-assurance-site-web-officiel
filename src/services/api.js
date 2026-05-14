import axios from 'axios'

/**
 * Instance Axios pointant vers VITE_API_URL (backend Express à connecter).
 * Exemple .env : VITE_API_URL=http://localhost:3000/api
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '',
  timeout: 20000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.response.use(
  (reponse) => reponse,
  (erreur) => {
    if (import.meta.env.DEV) {
      // Journal minimal en développement pour faciliter le debug
      console.error('[API]', erreur.message, erreur.response?.status)
    }
    return Promise.reject(erreur)
  },
)

/**
 * POST /rendez-vous
 * Corps JSON attendu côté Node/Express (exemple) :
 * {
 *   nom: string,
 *   prenom: string,
 *   telephone: string,
 *   email: string,
 *   typeAssurance: string,
 *   date: string,      // ISO date (YYYY-MM-DD)
 *   heure: string,
 *   message: string
 * }
 */
export async function envoyerRendezVous(donnees) {
  if (import.meta.env.VITE_MOCK_API === 'true') {
    await new Promise((r) => setTimeout(r, 800))
    return { ok: true, mock: true }
  }
  const { data } = await api.post('/rendez-vous', donnees)
  return data
}

/**
 * POST /contact
 * Corps JSON attendu :
 * { nom: string, email: string, telephone: string, sujet: string, message: string }
 */
export async function envoyerMessageContact(donnees) {
  if (import.meta.env.VITE_MOCK_API === 'true') {
    await new Promise((r) => setTimeout(r, 700))
    return { ok: true, mock: true }
  }
  const { data } = await api.post('/contact', donnees)
  return data
}

export default api
