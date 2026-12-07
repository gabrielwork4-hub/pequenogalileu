import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';

// Interruptor único de lançamento: site.config.json → "preview".
// true  = prévia: noindex, avisos de dados provisórios e, no GitHub Actions, publicação em subpasta.
// false = site oficial: publicado na raiz do domínio, indexável. O build só passa se todos os
//         dados de src/data/site.ts estiverem confirmados pela escola (ver "facts").
const launch = JSON.parse(readFileSync(new URL('./site.config.json', import.meta.url), 'utf8'));
const production = launch.preview === false;
const isGitHubPreview = process.env.GITHUB_ACTIONS === 'true' && !production;

export default defineConfig({
  site: production ? 'https://www.opequenogalileu.com' : isGitHubPreview ? 'https://gabrielwork4-hub.github.io' : 'http://localhost:4321',
  base: isGitHubPreview ? '/pequenogalileu' : '/',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
});
