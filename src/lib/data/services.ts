// 6 services cibles
export const SERVICES = [
  {
    slug: "pressing-a-domicile",
    nom: "Pressing à domicile",
    description: "Service de pressing avec collecte et livraison à domicile",
    icon: "shirt",
    prixMin: 5,
    prixMax: 25,
  },
  {
    slug: "repassage-a-domicile",
    nom: "Repassage à domicile",
    description: "Service de repassage par une repasseuse à domicile ou avec enlèvement",
    icon: "iron",
    prixMin: 15,
    prixMax: 40,
  },
  {
    slug: "blanchisserie-pickup",
    nom: "Blanchisserie pickup",
    description: "Blanchisserie avec collecte et livraison à domicile",
    icon: "laundry",
    prixMin: 20,
    prixMax: 60,
  },
  {
    slug: "nettoyage-a-sec",
    nom: "Nettoyage à sec",
    description: "Nettoyage à sec professionnel avec enlèvement à domicile",
    icon: "dry-clean",
    prixMin: 8,
    prixMax: 35,
  },
  {
    slug: "detachage-vetements",
    nom: "Détachage vêtements",
    description: "Traitement des taches difficiles sur vêtements délicats",
    icon: "stain",
    prixMin: 5,
    prixMax: 20,
  },
  {
    slug: "entretien-costumes-robes",
    nom: "Entretien costumes et robes",
    description: "Entretien professionnel costumes homme et robes de soirée",
    icon: "suit",
    prixMin: 15,
    prixMax: 80,
  },
] as const;

export type Service = typeof SERVICES[number];
