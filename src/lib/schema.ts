import { addressParts, facts, site } from '../data/site';

/**
 * Dados estruturados da escola (schema.org). Só entram os campos que a escola já confirmou
 * em src/data/site.ts; o que ainda é provisório fica de fora, para o Google nunca receber
 * telefone, endereço ou horário errados.
 */
export function preschoolSchema(homeUrl: string, imageUrl: string, logoUrl = new URL('icon-192.png', homeUrl).href): Record<string, unknown> {
  const address: Record<string, unknown> = {
    '@type': 'PostalAddress',
    addressLocality: addressParts.locality,
    addressRegion: addressParts.region,
    addressCountry: addressParts.country,
  };
  if (facts.address.confirmed) {
    address.streetAddress = addressParts.street;
  }
  if (site.postalCode) address.postalCode = site.postalCode;

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Preschool',
    '@id': `${homeUrl}#escola`,
    name: site.name,
    url: homeUrl,
    inLanguage: 'pt-BR',
    image: imageUrl,
    logo: logoUrl,
    description: [
      `Escola de educação infantil no Rio Pequeno, em São Paulo${facts.groups.confirmed ? `: ${facts.groups.value.replaceAll('; ', ', ')}` : ''}.`,
      facts.schoolPrograms.confirmed ? facts.schoolPrograms.value : null,
    ].filter(Boolean).join(' '),
    address,
    areaServed: [addressParts.neighborhood, 'Butantã', addressParts.locality],
  };
  if (facts.phone.confirmed) schema.telephone = `+55${site.phone.replace(/\D/g, '')}`;
  if (facts.email.confirmed) schema.email = site.email;
  const sameAs = [site.instagramUrl, site.mapsProfileUrl].filter(Boolean);
  if (sameAs.length) schema.sameAs = sameAs;
  if (site.mapsProfileUrl) schema.hasMap = site.mapsProfileUrl;
  return schema;
}

/** Site como entidade própria, publicado pela escola: liga o nome do site ao `Preschool` da home. */
export function websiteSchema(homeUrl: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${homeUrl}#site`,
    name: site.name,
    url: homeUrl,
    inLanguage: 'pt-BR',
    publisher: { '@id': `${homeUrl}#escola` },
  };
}
