import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import config from '../astro.config.mjs';

const read = (path) => readFile(new URL(`../dist/${path}`, import.meta.url), 'utf8');
const { preview } = JSON.parse(await readFile(new URL('../site.config.json', import.meta.url), 'utf8'));
const base = config.base.replace(/\/?$/, '/');
const canonical = new URL(`${base}quem-somos`, config.site).href;
const about = await read('quem-somos.html');
const home = await read('index.html');
const schemas = (html) => Array.from(
  html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs),
  ([, json]) => JSON.parse(json),
);

test('O idioma descreve o WebSite, não a entidade Preschool', async () => {
  const website = schemas(home).find((entry) => entry['@type'] === 'WebSite');
  assert.equal(website.inLanguage, 'pt-BR');
  for (const html of [home, await read('contato.html')]) {
    const school = schemas(html).find((entry) => entry['@type'] === 'Preschool');
    assert.equal(Object.hasOwn(school, 'inLanguage'), false);
  }
});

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
  const legacy = await read('a-escola.html');
  assert.ok(legacy.includes(`<meta http-equiv="refresh" content="0; url=${base}quem-somos">`));
  assert.ok(legacy.includes(`<link rel="canonical" href="${canonical}">`));
  assert.match(legacy, /<meta name="robots" content="noindex,follow">/);
  assert.ok(home.includes(`href="${base}quem-somos">Saiba mais sobre o Galileu</a>`));
  for (const page of ['proposta-pedagogica', 'duvidas-frequentes']) {
    assert.ok((await read(`${page}.html`)).includes(`href="${base}quem-somos#valores"`));
  }
  const sitemap = await read('sitemap-index.xml');
  if (preview) assert.doesNotMatch(sitemap, /<loc>/);
  else assert.ok(sitemap.includes(`<loc>${canonical}</loc>`));
  assert.doesNotMatch(sitemap, /\/a-escola\/?<\/loc>/);
});

test('O redirecionamento preserva o fragmento da URL antiga', async () => {
  const legacy = await read('a-escola.html');
  const [, destination, script] = legacy.match(/<script data-destination="([^"]+)">([\s\S]+?)<\/script>/);
  const locations = [];
  runInNewContext(script, {
    document: { currentScript: { dataset: { destination } } },
    location: { hash: '#valores', replace: (url) => locations.push(url) },
  });
  assert.deepEqual(locations, [`${base}quem-somos#valores`]);
});

test('URLs com barra final levam diretamente à página canônica sem depender de JavaScript', async () => {
  const routes = [['a-escola', 'quem-somos'], ['quem-somos', 'quem-somos'], ['blog', 'blog']];
  for (const [from, to] of routes) {
    const redirect = await read(`${from}/index.html`);
    const destination = `${base}${to}`;
    const finalUrl = new URL(destination, config.site).href;
    const target = await read(`${to}.html`);
    assert.ok(redirect.includes(`<meta http-equiv="refresh" content="0; url=${destination}">`));
    assert.ok(redirect.includes(`<link rel="canonical" href="${finalUrl}">`));
    assert.ok(redirect.includes(`<a href="${destination}">`));
    assert.match(redirect, /<meta name="robots" content="noindex,follow">/);
    assert.ok(target.includes(`<link rel="canonical" href="${finalUrl}">`));
    assert.doesNotMatch(target, /http-equiv="refresh"/i);

    const [, scriptDestination, script] = redirect.match(/<script data-destination="([^"]+)">([\s\S]+?)<\/script>/);
    const locations = [];
    runInNewContext(script, {
      document: { currentScript: { dataset: { destination: scriptDestination } } },
      location: { search: '?origem=folheto', hash: '#valores', replace: (url) => locations.push(url) },
    });
    assert.deepEqual(locations, [`${destination}?origem=folheto#valores`]);
  }
});

test('A página 404 não tenta redirecionar caminhos desconhecidos', async () => {
  const notFound = await read('404.html');
  assert.match(notFound, /Esta página não foi encontrada/);
  assert.match(notFound, /<meta name="robots" content="noindex,follow">/);
  assert.doesNotMatch(notFound, /http-equiv="refresh"|location\.replace/);
});
