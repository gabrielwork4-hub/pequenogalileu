import launch from '../../site.config.json';

/**
 * Dados da escola com controle de confirmação.
 *
 * Cada dado nasce com `confirmed: false`. Só vira `true` quando a escola aprova, e a fonte
 * fica registrada. Com `site.config.json` em "preview": false, o build falha se sobrar
 * algum dado não confirmado: dado provisório não vai ao ar por engano.
 * Registro dos documentos recebidos: central-galileu/3-documentos-da-escola/RECEBIDOS.md
 */
type Fact<T = string> = { value: T; confirmed: boolean; source: string };
const fact = <T = string>(value: T, confirmed: boolean, source: string): Fact<T> => ({ value, confirmed, source });

export const facts = {
  phone: fact('(11) 3719-1646', false, 'Apresentação 2027 (capa, p.6, p.8) e flyer: igual em todos os lugares'),
  // Conflito no material da escola: 5511957353127 (capa e flyer) × 5511957373127 (p.6 e p.8).
  // Preencher com o número certo e confirmar. Enquanto for null, nenhum link de WhatsApp é gerado.
  whatsapp: fact<string | null>(null, false, 'Dois números diferentes no material; aguardando a escola'),
  email: fact('secretariagalileu@colegiojjr.com.br', false, 'Apresentação 2027, p.6 (domínio do Colégio JJR; confirmar se é o e-mail público)'),
  address: fact('Rua Miguel Sevílio, 175 — Rio Pequeno, São Paulo/SP', false, 'Apresentação 2027 (p.6, p.8) e flyer; falta CEP e complemento'),
  hours: fact('Meio período: manhã das 8h às 12h ou tarde das 13h às 17h. Integral a combinar.', false, 'Apresentação 2027, p.6; horário de atendimento da secretaria ainda não informado'),
  instagram: fact('o_pequenogalileu', false, 'Apresentação 2027, p.8'),
  ageBercario: fact('A partir de 4 meses', false, 'Provisório: o material da escola não informa idades'),
  ageMaternal: fact('1 a 3 anos', false, 'Provisório: o material da escola não informa idades'),
  agePreEscola: fact('3 a 5 anos', false, 'Provisório: o material da escola não informa idades'),
};

/** Endereço em partes, para os dados estruturados. Vale o mesmo status de confirmação de `facts.address`. */
export const addressParts = { street: 'Rua Miguel Sevílio, 175', neighborhood: 'Rio Pequeno', locality: 'São Paulo', region: 'SP', country: 'BR' };

export const unconfirmedFacts = () => Object.entries(facts).filter(([, f]) => !f.confirmed).map(([key]) => key);

export const site = {
  name: 'O Pequeno Galileu',
  preview: launch.preview,
  url: 'https://www.opequenogalileu.com',
  locale: 'pt_BR',
  city: 'Rio Pequeno, São Paulo/SP',
  phone: facts.phone.value,
  whatsapp: facts.whatsapp.value,
  email: facts.email.value,
  address: facts.address.value,
  openingHours: facts.hours.value,
  instagram: facts.instagram.value,
  /** Telefone, WhatsApp e e-mail só aparecem quando os três estão confirmados e o WhatsApp tem número. */
  contactReady: facts.phone.confirmed && facts.whatsapp.confirmed && facts.email.confirmed && Boolean(facts.whatsapp.value),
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
  { href: '/a-escola', label: 'A escola' },
  { href: '/bercario', label: 'Berçário' },
  { href: '/maternal', label: 'Maternal' },
  { href: '/pre-escola', label: 'Pré-escola' },
  { href: '/rotina-e-cuidados', label: 'Rotina' },
  { href: '/estrutura-e-espacos', label: 'Espaços' },
  { href: '/matriculas', label: 'Matrículas' },
];

/** Como a página é citada na mensagem pronta do WhatsApp ("Vi a página ..."). */
export const pageLabels: Record<string, string> = {
  '/': 'inicial',
  '/a-escola': 'da escola',
  '/proposta-pedagogica': 'da proposta pedagógica',
  '/bercario': 'do Berçário',
  '/maternal': 'do Maternal',
  '/pre-escola': 'da Pré-escola',
  '/rotina-e-cuidados': 'de rotina e cuidados',
  '/estrutura-e-espacos': 'de estrutura e espaços',
  '/matriculas': 'de matrículas',
  '/agendar-visita': 'de agendamento de visita',
  '/contato': 'de contato',
  '/duvidas-frequentes': 'de perguntas frequentes',
};

export const programs = {
  bercario: {
    title: 'Berçário', age: facts.ageBercario.value, ageConfirmed: facts.ageBercario.confirmed,
    description: 'Um começo acolhedor, com rotina respeitosa, vínculo e descobertas em cada pequena conquista.',
    highlights: ['Acolhimento gradual', 'Rotina individualizada', 'Exploração sensorial'],
    intro: 'Os primeiros meses na escola trazem perguntas práticas e afetivas. Como começa a adaptação? Quem acompanha o bebê? Como a família fica sabendo do seu dia? Uma visita é o momento de conhecer as pessoas, os ambientes e as respostas da equipe.',
    daily: 'Alimentação, descanso, higiene, interações e brincadeiras fazem parte das conversas mais importantes de quem procura um berçário. O processo detalhado será confirmado com a coordenação no briefing da escola.',
    experience: 'Movimento, exploração de materiais e contato com outras crianças podem fazer parte das experiências do berçário. Um registro real da escola será inserido aqui junto das fotos na última etapa.',
    questions: ['Como a equipe organiza os primeiros dias?', 'Como são compartilhadas as informações sobre o bebê?', 'Quais ambientes são usados pelo grupo?'],
  },
  maternal: {
    title: 'Maternal', age: facts.ageMaternal.value, ageConfirmed: facts.ageMaternal.confirmed,
    description: 'Autonomia, linguagem, movimento e brincadeiras coletivas para expandir os horizontes.',
    highlights: ['Desfralde respeitoso', 'Expressão e movimento', 'Brincar com a natureza'],
    intro: 'O maternal é um período de novas formas de falar, brincar, participar e conviver. Para escolher a escola, vale conhecer os grupos, os espaços e como o dia combina experiências coletivas com cuidados cotidianos.',
    daily: 'Adaptação, higiene, descanso e desfralde costumam fazer parte da conversa com as famílias. Os procedimentos específicos do Galileu serão detalhados após a confirmação da coordenação.',
    experience: 'Histórias, movimento, materiais e conversas criam oportunidades de brincar e aprender. Vamos incluir aqui um projeto real do maternal, com o contexto e o acompanhamento da equipe.',
    questions: ['Como os grupos do maternal são organizados?', 'Como a escola conversa com a família sobre o desfralde?', 'Quais experiências e espaços fazem parte da rotina?'],
  },
  'pre-escola': {
    title: 'Pré-escola', age: facts.agePreEscola.value, ageConfirmed: facts.agePreEscola.confirmed,
    description: 'Investigação, histórias e projetos que fortalecem a curiosidade e a convivência.',
    highlights: ['Projetos investigativos', 'Letramento vivo', 'Transição acolhedora'],
    intro: 'Na pré-escola, as famílias procuram entender que experiências as crianças vivem, como os grupos são formados e de que modo seu desenvolvimento é acompanhado.',
    daily: 'As famílias podem perguntar como a equipe compartilha registros, conversa sobre o percurso da criança e organiza a continuidade da vida escolar. O processo próprio do Galileu será confirmado no briefing.',
    experience: 'Brincar, expressar ideias, investigar e conviver são partes importantes da educação infantil. Um projeto real da pré-escola será mostrado aqui com o registro das crianças e a intencionalidade da equipe.',
    questions: ['Quais são os grupos e as idades atendidas?', 'Como são documentadas as experiências das crianças?', 'Como a escola conversa sobre a transição para o Ensino Fundamental?'],
  },
};

export const posts = [
  { slug: 'adaptacao-escolar-como-acolher-os-primeiros-dias', category: 'Adaptação e vínculo', title: 'Como acolher os primeiros dias de adaptação escolar', excerpt: 'Perguntas que ajudam família e escola a conversar sobre o começo da criança.', minutes: '4 min', published: '', status: 'draft' },
  { slug: 'introducao-alimentar-com-respeito', category: 'Alimentação infantil', title: 'Introdução alimentar: o que perguntar à escola', excerpt: 'Uma conversa sobre refeições, orientações individuais e comunicação com a família.', minutes: '3 min', published: '', status: 'draft' },
  { slug: 'seguranca-na-educacao-infantil', category: 'Segurança e cuidado', title: 'Segurança na escola infantil: perguntas para uma visita', excerpt: 'O que perguntar à equipe sobre espaços, entrada, saída e comunicação.', minutes: '3 min', published: '', status: 'draft' },
];
