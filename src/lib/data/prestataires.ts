// Prestataires comparés
export const PRESTATAIRES = [
  {
    slug: "washapp",
    nom: "Washapp",
    type: "app",
    description: "Application de pressing à domicile, collecte en 2h",
    avantages: ["Collecte rapide", "Suivi en temps réel", "Paiement intégré"],
    inconvenients: ["Disponible grandes villes seulement", "Tarifs premium"],
    noteMoyenne: 4.2,
    prixMoyen: "à partir de 6€/pièce",
    url: "https://washapp.fr",
  },
  {
    slug: "presso",
    nom: "Presso",
    type: "app",
    description: "Pressing digital, enlèvement et livraison en 24h",
    avantages: ["Livraison 24h", "Prix transparents", "Application intuitive"],
    inconvenients: ["Couverture géographique limitée", "Pas de repassage à domicile"],
    noteMoyenne: 4.0,
    prixMoyen: "à partir de 5€/pièce",
    url: "https://presso.fr",
  },
  {
    slug: "pressing-traditionnel",
    nom: "Pressing traditionnel",
    type: "physique",
    description: "Pressing de quartier, dépôt et retrait en boutique",
    avantages: ["Prix compétitifs", "Relation de confiance", "Disponible partout"],
    inconvenients: ["Déplacement obligatoire", "Horaires contraints", "Pas de livraison"],
    noteMoyenne: 3.8,
    prixMoyen: "à partir de 4€/pièce",
    url: null,
  },
  {
    slug: "cesu-repasseuse",
    nom: "CESU / Repasseuse à domicile",
    type: "particulier",
    description: "Repasseuse indépendante payée en CESU, intervention à domicile",
    avantages: ["Réduction fiscale 50%", "Service personnalisé", "Flexibilité horaires"],
    inconvenients: ["Recherche et gestion manuelle", "Pas de pressing", "Engagement récurrent"],
    noteMoyenne: 4.5,
    prixMoyen: "10-15€/h nets (50% crédit d'impôt)",
    url: null,
  },
] as const;

export type Prestataire = typeof PRESTATAIRES[number];
