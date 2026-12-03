import { pageLabels, site } from '../data/site';

/** Caminho da página sem a base de publicação e sem barra final. "/" para a home. */
export function relativePath(pathname: string, base: string): string {
  const rel = pathname.startsWith(base) ? pathname.slice(base.length) : pathname.replace(/^\//, '');
  return '/' + rel.replace(/\/index\.html$/, '').replace(/\/$/, '');
}

/**
 * Link do WhatsApp com mensagem pronta que cita a página de origem, para a secretaria saber
 * de onde a família veio. Devolve null enquanto o contato não estiver confirmado.
 */
export function whatsappFor(pathname: string, base: string): string | null {
  if (!site.contactReady || !site.whatsapp) return null;
  const label = pageLabels[relativePath(pathname, base)];
  const text = label
    ? `Olá! Vi a página ${label} no site de O Pequeno Galileu e gostaria de conversar com a escola.`
    : 'Olá! Vim pelo site de O Pequeno Galileu e gostaria de conversar com a escola.';
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** Link `tel:` com código do país. Devolve null enquanto o contato não estiver confirmado. */
export function telHref(): string | null {
  if (!site.contactReady) return null;
  return `tel:+55${site.phone.replace(/\D/g, '')}`;
}
