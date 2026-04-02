/**
 * Formate un prix pour l'affichage
 */
export function formatPrix(min: number, max?: number): string {
  if (max) return `${min}€ – ${max}€`;
  return `à partir de ${min}€`;
}

/**
 * Formate un prix avec "à partir de"
 */
export function formatPrixMin(min: number, unite = 'pièce'): string {
  return `à partir de ${min}€/${unite}`;
}

/**
 * Capitalise la première lettre d'une chaîne
 */
export function capitalize(str: string): string {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Formate le nom d'une ville avec article défini (préposition "à")
 * Gère les villes commençant par une voyelle ou "Le/La/Les"
 */
export function formatVillePrep(nom: string): string {
  const voyelles = ['a', 'e', 'i', 'o', 'u', 'h'];
  const nomLower = nom.toLowerCase();

  if (nomLower.startsWith('le ')) return `au ${nom.slice(3)}`;
  if (nomLower.startsWith('la ')) return `à la ${nom.slice(3)}`;
  if (nomLower.startsWith('les ')) return `aux ${nom.slice(4)}`;
  if (voyelles.includes(nomLower[0])) return `à ${nom}`;
  return `à ${nom}`;
}

/**
 * Formate l'URL canonique complète
 */
export function formatCanonicalUrl(path: string, base = 'https://pressing-domicile.fr'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const withTrailing = clean.endsWith('/') ? clean : `${clean}/`;
  return `${base}${withTrailing}`;
}

/**
 * Tronque un texte à une longueur maximale avec ellipsis
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 3)}...`;
}

/**
 * Formate un nombre avec séparateur de milliers
 */
export function formatNumber(n: number): string {
  return new Intl.NumberFormat('fr-FR').format(n);
}

/**
 * Formate une population de ville
 */
export function formatPopulation(pop: number): string {
  if (pop >= 1_000_000) return `${(pop / 1_000_000).toFixed(1)}M hab.`;
  if (pop >= 1_000) return `${Math.round(pop / 1_000)}k hab.`;
  return `${pop} hab.`;
}
