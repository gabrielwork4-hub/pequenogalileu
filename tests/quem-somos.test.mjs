import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import config from '../astro.config.mjs';

const read = (path) => readFile(new URL(`../dist/${path}`, import.meta.url), 'utf8');
const { preview } = JSON.parse(await readFile(new URL('../site.config.json', import.meta.url), 'utf8'));
const base = config.base.replace(/\/?$/, '/');
const canonical = new URL(`${base}quem-somos`, config.site).href;
const about = await read('quem-somos/index.html');
const home = await read('index.html');
const schemas = (html) => Array.from(
  html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs),
  ([, json]) => JSON.parse(json),
);

test('Quem somos tem URL canônica, vínculo com Preschool e chamada para visita', () => {
  assert.ok(about.includes(`<link rel="canonical" href="${canonical}">`));
  assert.equal(about.match(/<h1\b/g)?.length, 1);
  assert.ok(about.includes('id="valores"'));
  const schema = schemas(about).find((entry) => entry['@type'] === 'AboutPage');
  const school = schemas(home).find((entry) => entry['@type'] === 'Preschool');
  assert.equal(schema.url, canonical);
  assert.equal(schema.about['@id'], school['@id']);
  assert.equal(Object.hasOwn(schema, 'foundingDate'), false);
  assert.ok(about.includes(`href="${base}agendar-visita">Agendar visita</a>`));
  assert.ok(about.includes(`aria-current="page">A escola</a>`));
});

test('A escola redireciona para Quem somos e os links internos levam direto ao conteúdo', async () => {
  const legacy = await read('a-escola/index.html');
  assert.ok(legacy.includes(`<meta http-equiv="refresh" content="0; url=${base}quem-somos">`));
  assert.ok(legacy.includes(`<link rel="canonical" href="${canonical}">`));
  assert.match(legacy, /<meta name="robots" content="noindex,follow">/);
  assert.ok(home.includes(`href="${base}quem-somos">Saiba mais sobre o Galileu</a>`));
  for (const page of ['proposta-pedagogica', 'duvidas-frequentes']) {
    assert.ok((await read(`${page}/index.html`)).includes(`href="${base}quem-somos#valores"`));
  }
  const sitemap = await read('sitemap-index.xml');
  if (preview) assert.doesNotMatch(sitemap, /<loc>/);
  else assert.ok(sitemap.includes(`<loc>${canonical}</loc>`));
  assert.doesNotMatch(sitemap, /\/a-escola\/?<\/loc>/);
});

test('O redirecionamento preserva o fragmento da URL antiga', async () => {
  const legacy = await read('a-escola/index.html');
  const [, destination, script] = legacy.match(/<script data-destination="([^"]+)">([\s\S]+?)<\/script>/);
  const locations = [];
  runInNewContext(script, {
    document: { currentScript: { dataset: { destination } } },
    location: { hash: '#valores', replace: (url) => locations.push(url) },
  });
  assert.deepEqual(locations, [`${base}quem-somos#valores`]);
});
