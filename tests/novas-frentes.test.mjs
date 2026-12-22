import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import config from '../astro.config.mjs';

const read = (path) => readFile(new URL(`../dist/${path}`, import.meta.url), 'utf8');
const base = config.base.replace(/\/?$/, '/');

test('A página inicial destaca os espaços e menciona Culinária entre as atividades', async () => {
  const home = await read('index.html');
  for (const frente of ['Escola da Inteligência', 'Horticultura', 'Ateliê de artes', 'Biblioteca', 'Sala das Profissões', 'Sala da Ludoterapia']) {
    assert.match(home, new RegExp(`<h3[^>]*>[^<]*${frente}[^<]*</h3>`));
  }
  assert.match(home, /<strong>Atividades<\/strong><span class="trust-text">[^<]*\bCulinária\b[^<]*<\/span>/);
});

test('Vida na escola apresenta as sete frentes, com orientação sobre as etapas', async () => {
  const vida = await read('vida-na-escola.html');
  const atividades = vida.match(/<section\b[^>]*\bid="atividades"[^>]*>(.*?)<\/section>/s)?.[1];
  assert.ok(atividades);
  const frentes = ['Escola da Inteligência', 'Culinária', 'Horticultura', 'Espaço Maker', 'Biblioteca', 'Sala das Profissões', 'Sala da Ludoterapia'];
  for (const frente of frentes) {
    assert.ok(atividades.includes(`<h3>${frente}</h3>`));
  }
  for (const frente of ['Escola da Inteligência', 'Sala da Ludoterapia']) {
    assert.match(atividades, new RegExp(`<h3>${frente}</h3><p>[^<]+</p><span[^>]*>Consulte a secretaria sobre as etapas atendidas\\.</span>`));
  }
  assert.ok(vida.includes(`href="${base}proposta-pedagogica#escola-da-inteligencia"`));
});

test('A proposta explica a EI e os espaços mostram fotos responsivas com descrições', async () => {
  const [proposta, espacos] = await Promise.all([read('proposta-pedagogica.html'), read('estrutura-e-espacos.html')]);
  const ei = proposta.match(/<section\b[^>]*\bid="escola-da-inteligencia"[^>]*>(.*?)<\/section>/s)?.[1];
  assert.ok(ei);
  for (const pilar of ['Gestão das emoções', 'Empatia', 'Autoconhecimento', 'Convivência']) {
    assert.ok(ei.includes(`<h3>${pilar}</h3>`));
  }
  assert.ok(ei.includes('Consulte a secretaria sobre as etapas atendidas.'));
  const imagens = [
    ['bercario-galileu', 'Berços brancos'],
    ['espaco-maker-culinaria-galileu', 'Mesa em U'],
    ['sala-das-profissoes-galileu', 'Mercadinho, feirinha e oficina'],
    ['sala-ludoterapia-galileu', 'Lousa digital com moldura laranja'],
    ['jogos-ludoterapia-galileu', 'Estante branca com jogos de tabuleiro'],
  ];
  for (const [arquivo, alt] of imagens) {
    const img = espacos.match(new RegExp(`<img\\b[^>]*\\bsrc="[^"]*/${arquivo}\\.[^"]+\\.webp"[^>]*>`))?.[0];
    assert.ok(img, `Foto otimizada ausente: ${arquivo}`);
    assert.ok(img.includes(`alt="${alt}`));
    assert.match(img, /\bsrcset="[^"]*480w[^"]*768w[^"]*1264w"/);
  }
  assert.equal(espacos.includes('espaco-ilustracao'), false);
});
