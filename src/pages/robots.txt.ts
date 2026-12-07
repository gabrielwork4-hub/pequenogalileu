import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { siteUrl } from '../lib/urls';

export const GET: APIRoute = ({ site: origin, url }) => {
  const sitemap = site.preview ? '' : `Sitemap: ${siteUrl('/sitemap-index.xml', origin ?? url)}\n`;
  return new Response(`User-agent: *\nAllow: /\n${sitemap}`, { headers: { 'Content-Type': 'text/plain' } });
};
