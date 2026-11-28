import { defineConfig } from 'astro/config';
import tailwind from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://porarrirr.github.io',
  base: '/apppages',
  output: 'static',
  trailingSlash: 'always',
  vite: { plugins: [tailwind()] },
});
