# Eneo Assurance — site vitrine

Application React (Vite) pour la vitrine **Eneo Assurance** : pages d’accueil, à propos, services, rendez-vous et contact, avec Tailwind CSS, Framer Motion et formulaires prêts pour un backend Node.js / Express.

## Prérequis

- [Node.js](https://nodejs.org/) 18 ou supérieur
- npm (fourni avec Node)

## Installation

```bash
npm install
```

## Configuration

1. Copier le fichier d’exemple des variables d’environnement :

   ```bash
   copy .env.example .env
   ```

   Sous macOS / Linux : `cp .env.example .env`

2. Éditer `.env` :

   - `VITE_API_URL` : URL de votre API Express (routes `POST /rendez-vous` et `POST /contact`).
   - `VITE_WHATSAPP_NUMBER` : numéro international sans le signe `+`.
   - `VITE_WHATSAPP_MESSAGE` : texte du premier message WhatsApp.
   - `VITE_MOCK_API=true` : permet de tester les écrans de succès sans serveur (réponses simulées).

## Scripts

| Commande        | Description                    |
|----------------|--------------------------------|
| `npm run dev`  | Serveur de développement Vite  |
| `npm run build`| Build de production            |
| `npm run preview` | Prévisualisation du build   |
| `npm run lint` | ESLint                         |

## Structure du dossier `src`

- `assets/` — images et médias statiques
- `components/` — composants UI réutilisables (Navbar, Footer, formulaires, etc.)
- `pages/` — pages par route
- `layouts/` — mise en page globale (`MainLayout`)
- `routes/` — configuration React Router
- `data/` — contenus et constantes métier (français)
- `hooks/` — hooks personnalisés
- `services/` — client HTTP Axios vers l’API
- `lib/` — utilitaires (animations Framer Motion partagées)

## Routes (URLs en français)

| Chemin        | Page        |
|---------------|-------------|
| `/`           | Accueil     |
| `/a-propos`   | À propos    |
| `/services`   | Services    |
| `/rendez-vous`| Rendez-vous |
| `/contact`    | Contact     |

## Intégration backend

Les formulaires envoient des requêtes `POST` vers :

- `{VITE_API_URL}/rendez-vous` — corps JSON : `nom`, `prenom`, `telephone`, `email`, `typeAssurance`, `date`, `heure`, `message`
- `{VITE_API_URL}/contact` — corps JSON : `nom`, `email`, `telephone`, `sujet`, `message`

Les détails du contrat sont rappelés en commentaires dans [`src/services/api.js`](src/services/api.js).

## Charte visuelle

Couleurs principales : bleu marine `#0F172A`, bleu `#1D4ED8`, vert accent `#10B981`, fond clair `#F8FAFC`. Police : **Plus Jakarta Sans** (chargée depuis Google Fonts dans `index.html`).
