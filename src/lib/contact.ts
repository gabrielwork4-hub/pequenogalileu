import { facts, pageLabels, site } from '../data/site';
import { cleanPath } from './urls';

/** Caminho da página sem a base de publicação e sem barra final. "/" para a home. */
export function relativePath(pathname: string, base: string): string {
  const path = cleanPath(pathname);
  const rel = path.startsWith(base) ? path.slice(base.length) : path.replace(/^\//, '');
  return '/' + rel.replace(/\/$/, '');
}

/**
 * Link do WhatsApp com mensagem pronta que cita a página de origem, para a secretaria saber
 * de onde a família veio. Devolve null enquanto o WhatsApp não estiver confirmado.
 */
export function whatsappFor(pathname: string, base: string): string | null {
  if (!facts.whatsapp.confirmed || !site.whatsapp) return null;
  const label = pageLabels[relativePath(pathname, base)];
  const text = label
    ? `Olá! Vi a página ${label} no site de O Pequeno Galileu e gostaria de conversar com a escola.`
    : 'Olá! Vim pelo site de O Pequeno Galileu e gostaria de conversar com a escola.';
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** Link `tel:` com código do país. Devolve null enquanto o telefone não estiver confirmado. */
export function telHref(): string | null {
  if (!facts.phone.confirmed) return null;
  return `tel:+55${site.phone.replace(/\D/g, '')}`;
}

export function mailtoHref(): string | null {
  return facts.email.confirmed ? `mailto:${site.email}` : null;
}
