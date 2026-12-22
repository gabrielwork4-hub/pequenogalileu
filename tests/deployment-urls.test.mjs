import assert from 'node:assert/strict';
import test from 'node:test';
import { deploymentUrls } from '../astro.config.mjs';

test('O domínio oficial usa HTTPS, sem www nem subpasta, inclusive no GitHub Actions', () => {
  for (const githubActions of [undefined, 'true']) {
    assert.deepEqual(deploymentUrls(false, githubActions), { site: 'https://opequenogalileu.net.br', base: '/' });
  }
});

test('A prévia conserva os endereços do GitHub Pages e do ambiente local', () => {
  assert.deepEqual(deploymentUrls(true, 'true'), { site: 'https://gabrielwork4-hub.github.io', base: '/pequenogalileu' });
  assert.deepEqual(deploymentUrls(true, undefined), { site: 'http://localhost:4321', base: '/' });
});
