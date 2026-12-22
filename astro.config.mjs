import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import { pagesRedirects } from './scripts/pages-redirects.mjs';

// Interruptor único de lançamento: site.config.json → "preview".
// true  = prévia: noindex, avisos de dados provisórios e, no GitHub Actions, publicação em subpasta.
// false = site oficial: publicado na raiz do domínio, indexável. O build só passa se todos os
//         dados de src/data/site.ts estiverem confirmados pela escola (ver "facts").
const launch = JSON.parse(readFileSync(new URL('./site.config.json', import.meta.url), 'utf8'));
const production = launch.preview === false;
const isGitHubPreview = process.env.GITHUB_ACTIONS === 'true' && !production;
const site = production ? 'https://www.opequenogalileu.net.br' : isGitHubPreview ? 'https://gabrielwork4-hub.github.io' : 'http://localhost:4321';
const base = isGitHubPreview ? '/pequenogalileu' : '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [pagesRedirects(site, base)],
});
