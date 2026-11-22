import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://agenticalternatives.to',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
