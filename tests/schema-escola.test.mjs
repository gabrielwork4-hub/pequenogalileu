import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import config from '../astro.config.mjs';

const read = (path) => readFile(new URL(`../dist/${path}`, import.meta.url), 'utf8');
const { preview } = JSON.parse(await readFile(new URL('../site.config.json', import.meta.url), 'utf8'));
const base = config.base.replace(/\/?$/, '/');
const home = new URL(base, config.site).href;
const schemas = (html) => Array.from(
  html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs),
  ([, json]) => JSON.parse(json),
);

test('As páginas de etapa descrevem a escola com o horário confirmado', async () => {
  for (const page of ['bercario', 'maternal', 'pre-escola']) {
    const school = schemas(await read(`${page}.html`)).find((entry) => entry['@type'] === 'Preschool');
    assert.equal(school['@id'], `${home}#escola`, page);
    assert.deepEqual(school.openingHoursSpecification, {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '06:40',
      closes: '18:40',
    }, page);
  }
});

test('O FAQPage traz as mesmas perguntas que aparecem na página', async () => {
  const html = await read('duvidas-frequentes.html');
  const faq = schemas(html).find((entry) => entry['@type'] === 'FAQPage');
  const list = html.slice(html.indexOf('faq-list'));
  const questions = Array.from(list.matchAll(/<details><summary>(.*?)<\/summary>/g), ([, question]) => question);
  assert.ok(faq.mainEntity.length > 0);
  assert.deepEqual(faq.mainEntity.map((entry) => entry.name), questions);
  assert.ok(faq.mainEntity.every((entry) => entry.acceptedAnswer.text && !entry.acceptedAnswer.text.includes('<')));
  assert.equal(faq.about['@id'], `${home}#escola`);
});

test('Páginas indexáveis ficam ligadas ao site e à escola; a prévia não ganha nó de página', async () => {
  const nodes = schemas(await read('matriculas.html'));
  const page = nodes.find((entry) => entry['@type'] === 'WebPage');
  if (preview) return assert.equal(page, undefined);
  assert.equal(page.isPartOf['@id'], `${home}#site`);
  assert.equal(page.about['@id'], `${home}#escola`);
});
