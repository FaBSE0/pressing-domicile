/**
 * Convertit une chaîne en slug URL (gère les accents français)
 */
export function slugify(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // supprime les diacritiques
    .replace(/[àáâãäå]/g, 'a')
    .replace(/[èéêë]/g, 'e')
    .replace(/[ìíîï]/g, 'i')
    .replace(/[òóôõö]/g, 'o')
    .replace(/[ùúûü]/g, 'u')
    .replace(/[ýÿ]/g, 'y')
    .replace(/[ñ]/g, 'n')
    .replace(/[ç]/g, 'c')
    .replace(/[œ]/g, 'oe')
    .replace(/[æ]/g, 'ae')
    .replace(/[^a-z0-9\s-]/g, '') // supprime les caractères non alphanumériques
    .trim()
    .replace(/[\s_-]+/g, '-')     // espaces et underscores → tirets
    .replace(/^-+|-+$/g, '');     // supprime les tirets en début/fin
}

/**
 * Génère un slug depuis un nom de ville
 */
export function slugifyVille(nom: string): string {
  return slugify(nom);
}

/**
 * Génère l'URL d'une page ville × service
 */
export function buildUrl(serviceSlug: string, villeSlug: string): string {
  return `/${serviceSlug}/${villeSlug}/`;
}
