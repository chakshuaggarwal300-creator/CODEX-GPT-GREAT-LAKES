import { defineConfig } from 'astro/config';
import { origin } from './src/data/release.mjs';

export default defineConfig({
  output: 'static',
  site: origin.origin,
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never' },
});
