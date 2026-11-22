import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://aialts.pages.dev',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
