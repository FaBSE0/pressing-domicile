# ADR-001 — Choix du stack technique

**Date:** 2026-04-02  
**Statut:** Accepté

## Contexte

Site SEO avec ~200+ pages statiques (30 villes × 6 services + comparatifs + pages hub).
Cible CSP+ urbains sur mobile. Objectif : Core Web Vitals optimaux.

## Décision

**Framework :** Astro 4.x  
**CSS :** Tailwind CSS v3 + shadcn/ui  
**Données :** TypeScript statique (villes, services, prestataires en fichiers .ts)  
**Formulaires :** Netlify Forms ou Formspree (serverless)  
**Déploiement :** Netlify ou Vercel (CDN global)

## Raisons

- Astro génère du HTML statique pur → meilleur SEO, Core Web Vitals parfaits
- Islands Architecture : composants React uniquement où nécessaire (formulaires)
- Tailwind + shadcn/ui = design system cohérent, rapide à développer
- Données statiques TypeScript : pas de BDD à gérer, déploiement simple
- Coût hébergement : ~0€ sur Netlify free tier

## Alternatives écartées

- **Next.js** : SSR inutile pour du contenu statique, overhead de complexité
- **WordPress** : performances médiocres, maintenance lourde
- **Webflow** : trop cher à l'échelle, contrôle SEO limité

## Conséquences

- Génération des 180+ pages via Astro `getStaticPaths()`
- Mise à jour des données = déploiement (acceptable pour ce projet)
- Formulaires de devis = service tiers (Formspree/Netlify Forms)
