/**
 * Catalogue des assurances — utilisé sur l’accueil et la page Services.
 * iconKey correspond à une clé du map d’icônes dans ServiceCard.
 */
export const services = [
  {
    id: 'tous-risques',
    iconKey: 'shield',
    titre: 'Assurance tous risques',
    description:
      'Couverture étendue pour protéger vos biens et votre activité face aux imprévus majeurs.',
    descriptionLongue:
      'Notre formule tous risques regroupe une protection maximale : dommages accidentels, vol, catastrophes naturelles selon conditions, et accompagnement personnalisé pour chaque sinistre. Idéale pour les profils exigeants qui souhaitent une tranquillité totale.',
    avantages: [
      'Garanties étendues et modularité',
      'Expert dédié en cas de sinistre',
      'Indemnisation rapide selon dossier',
    ],
  },
  {
    id: 'maladie',
    iconKey: 'health',
    titre: 'Assurance maladie',
    description:
      'Prise en charge des soins et hospitalisations pour vous et votre famille, avec des réseaux de soins partenaires.',
    descriptionLongue:
      'Souscrire à une assurance maladie Eneo, c’est sécuriser votre budget santé : consultations, analyses, hospitalisation et options dentaire/optique selon formules. Nos conseillers vous aident à choisir la couverture adaptée à votre foyer.',
    avantages: [
      'Tiers payant sur réseau agréé',
      'Téléconsultation incluse selon formule',
      'Prévention et bilans santé',
    ],
  },
  {
    id: 'scolaire',
    iconKey: 'school',
    titre: 'Assurance scolaire',
    description:
      'Protection des élèves sur le trajet, à l’école et lors des activités périscolaires.',
    descriptionLongue:
      'L’assurance scolaire couvre les accidents corporels de l’enfant dans le cadre scolaire et associé. Tarifs accessibles, souscription simple et assistance aux familles en cas d’événement.',
    avantages: [
      'Couverture trajet domicile-école',
      'Activités sportives et sorties',
      'Attestation rapide pour l’établissement',
    ],
  },
  {
    id: 'habitation',
    iconKey: 'home',
    titre: 'Assurance habitation',
    description:
      'Sécurisez votre logement : incendie, dégâts des eaux, vol et responsabilité civile locative.',
    descriptionLongue:
      'Que vous soyez propriétaire ou locataire, notre assurance habitation protège votre patrimoine et votre responsabilité vis-à-vis des tiers. Options mobilier, équipements high-tech et jardin selon vos besoins.',
    avantages: [
      'Intervention d’urgence 24h/24 selon garanties',
      'Pack responsabilité civile',
      'Évaluation personnalisée du capital mobilier',
    ],
  },
  {
    id: 'voyage',
    iconKey: 'plane',
    titre: 'Assurance voyage',
    description:
      'Annulation, bagages, rapatriement et frais médicaux à l’étranger pour voyager l’esprit tranquille.',
    descriptionLongue:
      'Partez en mission ou en vacances avec une couverture voyage claire : frais médicaux à l’international, assistance rapatriement, retard de vol et perte de bagages. Formules courte durée ou annuelle.',
    avantages: [
      'Assistance mondiale 7j/7',
      'Carte d’assistance téléchargeable',
      'Extension sports à la carte',
    ],
  },
  {
    id: 'auto',
    iconKey: 'car',
    titre: 'Assurance automobile',
    description:
      'Tiers, tiers plus ou tous risques : des offres auto adaptées à votre véhicule et à votre usage.',
    descriptionLongue:
      'Nous comparons au sein de notre gamme les formules au meilleur rapport garanties/prix : bris de glace, véhicule de remplacement, protection juridique et dépannage sur option. Conducteur prudent ou jeune permis : nous trouvons une solution.',
    avantages: [
      'Bonus fidélité et parcours sans sinistre',
      'Cristaux et accessoires couverts selon formule',
      'Atelier partenaire pour réparations',
    ],
  },
]
