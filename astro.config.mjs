// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://vishalbiswas.github.io',
  vite: {
    plugins: [tailwindcss()],
  },
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Aleo',
      cssVariable: '--font-aleo',
      weights: ['100 900'],
      styles: ['normal', 'italic'],
    },
  ],
});
