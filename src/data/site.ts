import launch from '../../site.config.json';
import contactEmail from './contact-email.json';

/**
 * Dados da escola com controle de confirmação.
 *
 * Cada dado nasce com `confirmed: false`. Só vira `true` quando a escola aprova, e a fonte
 * fica registrada. Com `site.config.json` em "preview": false, o build falha se sobrar algum
 * dado obrigatório não confirmado: dado provisório não vai ao ar por engano.
 * Dados `optional` só aparecem no site quando confirmados e não bloqueiam o lançamento.
 * Registro dos documentos recebidos: central-galileu/3-documentos-da-escola/RECEBIDOS.md
 */
type Fact<T = string> = { value: T; confirmed: boolean; source: string; optional: boolean };
const fact = <T = string>(value: T, confirmed: boolean, source: string, optional = false): Fact<T> => ({ value, confirmed, source, optional });

export const facts = {
  phone: fact('(11) 3719-1646', true, 'Apresentação 2027, Instagram oficial e placa da escola (conferidos em 07/12/2026)'),
  whatsapp: fact<string | null>('5511957353127', true, 'Escola (Vilma), 2026-12-21'),
  email: fact(contactEmail.value, contactEmail.confirmed, contactEmail.source),
  address: fact(
    { street: 'Rua Miguel Sevílio, 175', neighborhood: 'Rio Pequeno', locality: 'São Paulo', region: 'SP', country: 'BR' },
    false,
    'Rua e número confirmados no briefing (bio do Instagram e QEdu); complemento ainda pendente',
  ),
  postalCode: fact('05379-180', true, 'Perfil da Empresa no Google Maps; publicação aprovada por Gabriel em 07/12/2026', true),
  hours: fact(
    { days: 'Segunda a sexta', opening: '6h40 às 18h40', secretary: '8h às 11h30 e 13h às 17h' },
    true,
    'Escola (Vilma), 2026-12-21',
  ),
  periods: fact(
    { meioPeriodo: { manha: '8h às 12h', tarde: '13h às 17h' }, integral: 'a combinar com a secretaria' },
    false,
    'Apresentação 2027, p.6',
  ),
  // Nomes das turmas como aparecem no material. A capa e a página 4 divergem (Maternal I e II só aparece na página 4).
  groups: fact('Berçário; Mini Maternal; Maternal I e II; Jardim I e II', false, 'Apresentação 2027 (capa e p.4); aguardando a lista oficial'),
  schoolPrograms: fact(
    'O programa socioemocional Escola da Inteligência integra a proposta pedagógica. Entre as vivências estão Culinária, Horticultura e atividades de Espaço Maker. A escola conta com horta, Ateliê de artes, Espaço Culinária, Biblioteca, Sala das Profissões e Sala da Ludoterapia, um espaço para brincar e se expressar.',
    true,
    'Planejamento Novas Frentes e conteúdo aprovado para publicação na fase 1 (PR #14); nomes dos espaços revistos por Vilma e Gabriel; oferta por etapa não confirmada',
    true,
  ),
  instagram: fact('o_pequenogalileu', true, 'Confirmado por Gabriel em 07/12/2026 (Apresentação 2027, p.8)', true),
  mapsProfile: fact('https://www.google.com/maps?cid=2135161781780163902', true, 'Perfil enviado por Gabriel; endereço e telefone conferidos em 07/12/2026', true),
  // Idades: o material não informa. Só aparecem no site depois de confirmadas.
  ageBercario: fact('A partir de 4 meses', false, 'Provisório: o material da escola não informa idades', true),
  ageMaternal: fact('1 a 3 anos', false, 'Provisório: o material da escola não informa idades', true),
  agePreEscola: fact('3 a 5 anos', false, 'Provisório: o material da escola não informa idades', true),
};

/** Endereço em partes, para os dados estruturados. Vale o mesmo status de confirmação de `facts.address`. */
export const addressParts = facts.address.value;

export const unconfirmedFacts = () => Object.entries(facts).filter(([, f]) => !f.optional && (!f.confirmed || f.value === null)).map(([key]) => key);

const { days, opening, secretary } = facts.hours.value;
const { street, neighborhood, locality, region } = addressParts;
const postalCode = facts.postalCode.confirmed ? facts.postalCode.value : null;
const address = `${street} — ${neighborhood}, ${locality}/${region}${postalCode ? `, CEP ${postalCode}` : ''}`;
const mapsProfileUrl = facts.mapsProfile.confirmed ? facts.mapsProfile.value : null;

export const site = {
  name: 'O Pequeno Galileu',
  preview: launch.preview,
  locale: 'pt_BR',
  city: `${neighborhood}, ${locality}/${region}`,
  phone: facts.phone.value,
  whatsapp: facts.whatsapp.value,
  whatsappDisplay: facts.whatsapp.value?.replace(/^55(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3'),
  email: facts.email.value,
  address,
  postalCode,
  mapsProfileUrl,
  mapUrl: mapsProfileUrl ?? `https://www.google.com/maps/search/?${new URLSearchParams({ api: '1', query: address })}`,
  openingHours: `${days}: ${opening}`,
  secretaryHours: `${days}: ${secretary}`,
  instagramUrl: facts.instagram.confirmed ? `https://www.instagram.com/${facts.instagram.value}/` : null,
  contactPendingMessage: 'Canais em validação com a escola.',
  notice: 'Dados de contato e imagens provisórios — aguardando validação da escola.',
};

if (!site.preview) {
  const pending = unconfirmedFacts();
  if (pending.length) {
    throw new Error(
      `Lançamento bloqueado: dados não confirmados pela escola (${pending.join(', ')}). ` +
        'Confirme-os em src/data/site.ts (confirmed: true) ou mantenha "preview": true em site.config.json.',
    );
  }
}

export const navigation = [
  { href: '/quem-somos', label: 'A escola' },
  { href: '/bercario', label: 'Berçário' },
  { href: '/maternal', label: 'Maternal' },
  { href: '/pre-escola', label: 'Pré-escola' },
  { href: '/vida-na-escola', label: 'Vida na escola' },
  { href: '/estrutura-e-espacos', label: 'Espaços' },
  { href: '/matriculas', label: 'Matrículas' },
];

/** Como a página é citada na mensagem pronta do WhatsApp ("Vi a página ..."). */
export const pageLabels: Record<string, string> = {
  '/': 'inicial',
  '/quem-somos': 'Quem somos',
  '/proposta-pedagogica': 'da proposta pedagógica',
  '/bercario': 'do Berçário',
  '/maternal': 'do Mini Maternal e do Maternal',
  '/pre-escola': 'da Pré-escola (Jardim)',
  '/vida-na-escola': 'da vida na escola',
  '/rotina-e-cuidados': 'de rotina e cuidados',
  '/estrutura-e-espacos': 'de estrutura e espaços',
  '/matriculas': 'de matrículas',
  '/agendar-visita': 'de agendamento de visita',
  '/contato': 'de contato',
  '/duvidas-frequentes': 'de perguntas frequentes',
};

export { posts, publishedPosts } from './blog';
