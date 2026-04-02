#!/usr/bin/env node
// Génère public/sitemap.xml à partir des routes connues

import { VILLES }      from '../src/lib/data/villes.ts';
import { SERVICES }    from '../src/lib/data/services.ts';

const BASE = 'https://pressing-domicile.fr';
const today = new Date().toISOString().split('T')[0];

const urls = [
  // Pages statiques prioritaires
  { loc: '/',             priority: '1.0', changefreq: 'weekly' },
  { loc: '/villes/',      priority: '0.8', changefreq: 'monthly' },
  { loc: '/services/',    priority: '0.8', changefreq: 'monthly' },
  { loc: '/comparatifs/', priority: '0.8', changefreq: 'monthly' },
  { loc: '/comparatifs/washapp-vs-presso/', priority: '0.7', changefreq: 'monthly' },
  { loc: '/comparatifs/pressing-vs-cesu/', priority: '0.7', changefreq: 'monthly' },
  // Hubs villes
  ...VILLES.map(v => ({ loc: `/villes/${v.slug}/`, priority: '0.7', changefreq: 'monthly' })),
  // Hubs services
  ...SERVICES.map(s => ({ loc: `/services/${s.slug}/`, priority: '0.7', changefreq: 'monthly' })),
  // Pages croisées service × ville (les 180 pages clés)
  ...SERVICES.flatMap(s =>
    VILLES.map(v => ({ loc: `/${s.slug}/${v.slug}/`, priority: '0.6', changefreq: 'monthly' }))
  ),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${BASE}${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

import { writeFileSync } from 'fs';
writeFileSync('./public/sitemap.xml', xml);
console.log(`✅ Sitemap généré — ${urls.length} URLs`);
