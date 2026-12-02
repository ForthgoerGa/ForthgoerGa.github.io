import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://forthgoerga.github.io',
  output: 'static',
  build: {
    assets: 'assets',
  },
});
