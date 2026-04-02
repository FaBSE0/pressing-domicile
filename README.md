# pressing-domicile.fr

Site de lead generation et comparateur pour le pressing et repassage à domicile en France.

## Cible
CSP+, familles actives, cadres urbains — **top 30 villes françaises**

## Services couverts
- Pressing à domicile
- Repassage à domicile
- Blanchisserie pickup
- Nettoyage à sec
- Détachage vêtements
- Entretien costumes / robes de soirée

## Comparatifs
Washapp vs Presso vs Pressing traditionnel vs CESU/Repasseuse

## Stack
- **Astro 4.x** — génération statique
- **Tailwind CSS** + **shadcn/ui** — design system
- **TypeScript** — données typées
- **Formspree** — formulaires de devis

## Structure URL
```
/                                    → Hub national
/villes/[ville]/                     → Hub ville
/services/[service]/                 → Hub service
/[service]/[ville]/                  → Page ville × service (180 pages)
/comparatifs/washapp-vs-presso/      → Comparatifs
/comparatifs/pressing-vs-cesu/       → Comparatifs
```

## Lancer en dev
```bash
npm install
npm run dev
```

## Générer les pages
```bash
npm run generate:villes
npm run generate:services
```

## Docs
- `docs/adr/` — Architecture Decision Records
