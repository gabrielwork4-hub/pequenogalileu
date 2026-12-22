import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import { pagesRedirects } from './scripts/pages-redirects.mjs';

// Interruptor único de lançamento: site.config.json → "preview".
// true  = prévia: noindex, avisos de dados provisórios e, no GitHub Actions, publicação em subpasta.
// false = site oficial: publicado na raiz do domínio, indexável. O build só passa se todos os
//         dados de src/data/site.ts estiverem confirmados pela escola (ver "facts").
const launch = JSON.parse(readFileSync(new URL('./site.config.json', import.meta.url), 'utf8'));

/** @param {boolean} preview @param {string | undefined} githubActions */
export function deploymentUrls(preview, githubActions) {
  if (preview === false) return { site: 'https://www.opequenogalileu.net.br', base: '/' };
  if (githubActions === 'true') return { site: 'https://gabrielwork4-hub.github.io', base: '/pequenogalileu' };
  return { site: 'http://localhost:4321', base: '/' };
}

const { site, base } = deploymentUrls(launch.preview, process.env.GITHUB_ACTIONS);

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [pagesRedirects(site, base)],
});
