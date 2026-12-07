import { addressParts, facts, site } from '../data/site';

const preschoolId = `${site.url}/#escola`;

/**
 * Dados estruturados da escola (schema.org). Só entram os campos que a escola já confirmou
 * em src/data/site.ts; o que ainda é provisório fica de fora, para o Google nunca receber
 * telefone, endereço ou horário errados.
 */
export function preschoolSchema(imageUrl: string): Record<string, unknown> {
  const address: Record<string, unknown> = {
    '@type': 'PostalAddress',
    addressLocality: addressParts.locality,
    addressRegion: addressParts.region,
    addressCountry: addressParts.country,
  };
  if (facts.address.confirmed) {
    address.streetAddress = addressParts.street;
    address.addressNeighborhood = addressParts.neighborhood;
  }

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Preschool',
    '@id': preschoolId,
    name: site.name,
    url: site.url,
    inLanguage: 'pt-BR',
    image: imageUrl,
    address,
    areaServed: ['Rio Pequeno', 'Butantã', 'São Paulo'],
  };
  if (facts.phone.confirmed) schema.telephone = `+55${site.phone.replace(/\D/g, '')}`;
  if (facts.email.confirmed) schema.email = site.email;
  if (facts.instagram.confirmed) schema.sameAs = [`https://www.instagram.com/${site.instagram}/`];
  return schema;
}

export function aboutPageSchema(url: string, name: string, description: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': url,
    url,
    name,
    description,
    inLanguage: 'pt-BR',
    about: { '@id': preschoolId },
  };
}
