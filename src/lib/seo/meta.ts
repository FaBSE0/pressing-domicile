// Générateur de métadonnées SEO
import type { Ville } from "../data/villes";
import type { Service } from "../data/services";

export function getVilleServiceMeta(ville: Ville, service: Service) {
  return {
    title: `${service.nom} à ${ville.nom} — Comparatif & Devis Gratuit`,
    description: `Trouvez le meilleur service de ${service.nom.toLowerCase()} à ${ville.nom}. Comparatif des prestataires, tarifs 2024 et devis gratuit en ligne. Livraison à domicile disponible.`,
    canonical: `https://pressing-domicile.fr/${service.slug}/${ville.slug}/`,
    og: {
      title: `${service.nom} à ${ville.nom} : les meilleurs prestataires`,
      description: `Comparez les services de ${service.nom.toLowerCase()} à ${ville.nom}. Devis gratuit, tarifs transparents.`,
      type: "website",
    },
  };
}

export function getVilleMeta(ville: Ville) {
  return {
    title: `Pressing & Repassage à domicile à ${ville.nom} — Comparatif 2024`,
    description: `Meilleurs services de pressing et repassage à domicile à ${ville.nom}. Comparatif Washapp, Presso, CESU. Devis gratuit, collecte rapide.`,
    canonical: `https://pressing-domicile.fr/villes/${ville.slug}/`,
    og: {
      title: `Pressing à domicile à ${ville.nom}`,
      description: `Trouvez votre service de pressing à ${ville.nom}. Comparatif et devis gratuit.`,
      type: "website",
    },
  };
}

export function getServiceMeta(service: Service) {
  return {
    title: `${service.nom} en France — Comparatif & Devis`,
    description: `${service.description}. Comparatif des meilleurs prestataires en France, tarifs et avis. Devis gratuit.`,
    canonical: `https://pressing-domicile.fr/services/${service.slug}/`,
    og: {
      title: service.nom,
      description: service.description,
      type: "website",
    },
  };
}
