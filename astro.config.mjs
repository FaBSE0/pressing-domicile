import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://pressing-domicile.fr',
  integrations: [
    tailwind(),
    react(),
  ],
  output: 'static',
  trailingSlash: 'always',
});
