import type { APIRoute } from 'astro';
import { publishedPosts, site } from '../data/site';
import { siteUrl } from '../lib/urls';

export const GET: APIRoute = ({ site: origin, url }) => {
  const home = origin ?? url;
  const items = publishedPosts.map((post) => `<item><title><![CDATA[${post.title}]]></title><link>${siteUrl(`/blog/${post.slug}`, home)}</link><description><![CDATA[${post.excerpt}]]></description><pubDate>${new Date(post.published).toUTCString()}</pubDate></item>`).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${site.name}</title><link>${siteUrl('/', home)}</link><description>Conteúdos sobre primeira infância.</description>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
