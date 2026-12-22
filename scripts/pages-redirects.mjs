import { constants } from 'node:fs';
import { copyFile, mkdir, writeFile } from 'node:fs/promises';
import { redirectPage } from '../src/lib/redirect-page.mjs';

/** @param {string} site @param {string} base @returns {import('astro').AstroIntegration} */
export function pagesRedirects(site, base) {
  const prefix = base.replace(/\/?$/, '/');
  return {
    name: 'pages-redirects',
    hooks: {
      async 'astro:build:done'({ dir, pages }) {
        // O GitHub Pages serve /rota de rota.html e /rota/ de rota/index.html.
        for (const { pathname } of pages) {
          if (!pathname || pathname === '404') continue;
          const directory = new URL(`${pathname}/`, dir);
          const output = new URL('index.html', directory);
          await mkdir(directory, { recursive: true });
          if (pathname === 'a-escola') {
            await copyFile(new URL('a-escola.html', dir), output, constants.COPYFILE_EXCL);
          } else {
            const destination = `${prefix}${pathname}`;
            await writeFile(output, redirectPage(destination, new URL(destination, site).href), { flag: 'wx' });
          }
        }
      },
    },
  };
}
