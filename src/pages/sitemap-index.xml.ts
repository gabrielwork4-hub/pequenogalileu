import type { APIRoute } from 'astro';
import { publishedPosts, site } from '../data/site';
import { siteUrl } from '../lib/urls';
const routes = ['/', '/quem-somos', '/proposta-pedagogica', '/rotina-e-cuidados', '/vida-na-escola', '/estrutura-e-espacos', '/bercario', '/maternal', '/pre-escola', '/matriculas', '/agendar-visita', '/contato', '/duvidas-frequentes', '/privacidade', '/termos-de-uso'];
export const GET: APIRoute = ({ site: origin, url }) => {
  const blogRoutes = publishedPosts.length ? ['/blog', ...publishedPosts.map((post) => `/blog/${post.slug}`)] : [];
  const urls = site.preview ? '' : [...routes, ...blogRoutes]
    .map((route) => `<url><loc>${siteUrl(route, origin ?? url)}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
