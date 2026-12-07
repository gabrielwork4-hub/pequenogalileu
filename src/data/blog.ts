export const clusters = {
  A: 'Acolhimento, rotina e cuidados',
  B: 'Desenvolvimento e etapas',
  C: 'Aprender brincando',
  D: 'Escolha da escola e ingresso',
};

type Link = { href: string; label: string };
type Section = { heading: string; paragraphs: string[]; link?: Link; review?: string };
export type Post = {
  slug: string;
  cluster: keyof typeof clusters;
  category: string;
  title: string;
  excerpt: string;
  status: 'draft' | 'published';
  published: string;
  updated?: string;
  author?: string;
  reviewer?: string;
  pillars: string[];
  opening: Link;
  sections: Section[];
  related: string[];
  sources?: Link[];
  review?: string;
};

const rotina = { href: '/rotina-e-cuidados', label: 'Rotina e cuidados no Pequeno Galileu' };
const proposta = { href: '/proposta-pedagogica', label: 'Proposta pedagógica do Pequeno Galileu' };
const bercario = { href: '/bercario', label: 'Conheça a etapa do Berçário' };
const maternal = { href: '/maternal', label: 'Conheça o Mini Maternal e o Maternal' };
const jardim = { href: '/pre-escola', label: 'Conheça a Pré-escola (Jardim)' };
const bncc = { href: 'https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf', label: 'MEC — Base Nacional Comum Curricular: Educação Infantil' };

export const postSlugs = {
  desfralde: 'desfralde-na-educacao-infantil',
  adaptacao: 'adaptacao-escolar-como-acolher-os-primeiros-dias',
  alimentacao: 'alimentacao-saudavel-na-educacao-infantil',
  marcos: 'marcos-do-desenvolvimento-infantil',
  brincar: 'brincar-na-educacao-infantil',
};

export const posts: Post[] = [
  {
    slug: postSlugs.desfralde, cluster: 'A', category: 'Rotina e autonomia',
    title: 'Desfralde: quando começar, sinais e como a escola acompanha',
    excerpt: 'O desfralde pode começar com uma conversa entre família e escola. Observe como a criança percebe o próprio corpo, como pede ajuda e se mostra interesse pelo banheiro, sem transformar a idade em prazo.',
    status: 'draft', published: '', pillars: ['/rotina-e-cuidados'], opening: rotina,
    sections: [
      { heading: 'Quando começar o desfralde?', paragraphs: [
        'Não existe uma idade que, sozinha, diga quando a criança está pronta. Alguns sinais para observar são notar a fralda molhada, avisar antes ou depois de fazer xixi ou cocô, demonstrar curiosidade pelo vaso ou penico e conseguir participar de pequenas ações, como ajudar a abaixar a roupa.',
        'Olhe para o conjunto e considere o momento da criança. Mudanças na rotina podem alterar a disposição dela. Se houver recusa, evite insistir ou comparar com outras crianças; a família pode retomar a conversa e ajustar o combinado.',
      ] },
      { heading: 'Como conversar com a escola sobre o desfralde', paragraphs: [
        'Conte quais palavras a criança usa para avisar que precisa ir ao banheiro, em quais situações costuma pedir ajuda e o que já funciona em casa. Pergunte quem a acompanha na escola, como a equipe registra e comunica o dia e se vale mandar roupas extras.',
        'Acidentes fazem parte do processo. Troque a roupa sem repreender e trate o episódio como informação para ajustar a rotina, não como prova de que a criança voltou atrás.',
      ], link: maternal, review: 'Coordenação: confirmar como a família inicia a conversa, quem acompanha o banheiro, o que trazer de casa e como a equipe comunica o dia.' },
      { heading: 'E o desfralde noturno?', paragraphs: [
        'Estar sem fralda durante o dia não significa que a criança esteja pronta para dormir sem ela. Não use uma etapa como prazo para a outra. Se houver dor, desconforto recorrente ou dúvidas sobre a saúde da criança, converse com o profissional que a acompanha.',
      ] },
    ],
    related: [postSlugs.adaptacao, postSlugs.alimentacao, postSlugs.marcos],
  },
  {
    slug: postSlugs.adaptacao, cluster: 'A', category: 'Adaptação e vínculo',
    title: 'Adaptação escolar na educação infantil: como acolher os primeiros dias',
    excerpt: 'A adaptação escolar na educação infantil começa antes da primeira despedida e pode continuar por semanas. O foco é construir confiança entre a criança, a família e a equipe, sem um prazo igual para todos.',
    status: 'draft', published: '', pillars: ['/rotina-e-cuidados'], opening: rotina,
    sections: [
      { heading: 'Adaptação no primeiro ano de vida', paragraphs: [
        'Compartilhe os sinais que o bebê usa para expressar cansaço, desconforto ou vontade de interagir. Pergunte quem será a pessoa de referência na chegada, como a equipe conhece os hábitos da família e o que ela costuma comunicar depois que o bebê é acolhido.',
      ], link: bercario, review: 'Confirmar quem acolhe o bebê e como a escola registra e devolve as observações à família.' },
      { heading: 'Adaptação por volta dos 2 e 3 anos', paragraphs: [
        'Avise com palavras simples o que vai acontecer e combine uma despedida que a família consiga repetir. Em vez de sair escondido, diga que vai voltar e use uma referência que a criança entenda, desde que corresponda ao combinado do dia.',
        'Na saída, pergunte à equipe se a criança encontrou uma brincadeira ou uma pessoa com quem se sentiu à vontade. A reação na despedida é apenas uma parte do que aconteceu.',
      ], link: maternal, review: 'Validar como são combinados horários, presença de responsáveis e objetos de conforto, sem sugerir uma regra universal.' },
      { heading: 'Adaptação por volta dos 4 e 5 anos', paragraphs: [
        'Convide a criança a contar o que espera da escola e deixe espaço para perguntas sobre colegas, sala e rotina. Depois, experimente perguntar “com quem você brincou?” ou “o que você gostaria de mostrar amanhã?”, em vez de exigir um relato completo.',
      ], link: jardim },
      { heading: 'O que observar nas semanas seguintes', paragraphs: [
        'Troque com a equipe observações concretas: o que a criança explorou, de quem aceitou ajuda e em quais momentos precisou de mais apoio. Se algo continuar preocupando a família, converse com a coordenação para decidir quais ajustes vale acompanhar.',
      ], review: 'Coordenação: validar o processo, os canais de comunicação e as idades oficiais. As faixas do artigo são referências gerais, não critérios de matrícula.' },
    ],
    related: [postSlugs.desfralde, postSlugs.alimentacao],
  },
  {
    slug: postSlugs.alimentacao, cluster: 'A', category: 'Alimentação infantil',
    title: 'Alimentação saudável na educação infantil: o que perguntar à escola',
    excerpt: 'Para entender como a alimentação saudável é trabalhada na educação infantil, pergunte o que é servido, quem acompanha as refeições e como a escola conversa com a família sobre necessidades individuais.',
    status: 'draft', published: '', pillars: ['/rotina-e-cuidados'], opening: rotina,
    sections: [
      { heading: 'Que perguntas fazer sobre o cardápio?', paragraphs: [
        'Pergunte quais refeições correspondem à etapa e ao período da criança, como consultar o cardápio e quem pode explicar mudanças ou substituições. Se a família enviar algum alimento, confirme primeiro as regras de envio e armazenamento.',
        'Observe também a refeição como momento de convivência. Vale perguntar como a equipe convida a criança a conhecer novos alimentos, sem pressão, e o que faz quando ela prefere não experimentar.',
      ], review: 'Confirmar refeições por período, acesso ao cardápio, regras para alimentos de casa e quem supervisiona as refeições.' },
      { heading: 'Introdução alimentar no berçário', paragraphs: [
        'Se o bebê está começando a comer, leve à conversa as orientações do profissional que o acompanha. Pergunte quem recebe essas informações, como elas chegam a quem serve a refeição e de que forma a família fica sabendo o que aconteceu no dia.',
        'Este texto não prescreve alimentos, idade, texturas ou quantidades. As orientações individuais devem vir do profissional que acompanha a criança.',
      ], link: bercario, review: 'Confirmar como são recebidas as orientações individuais no berçário e qual é o canal de retorno às famílias.' },
      { heading: 'Restrições alimentares: o que combinar antes do primeiro dia', paragraphs: [
        'Se a criança tem alergia ou outra restrição, pergunte quem recebe a documentação, como a equipe é informada e quem é o contato da família para atualizar uma orientação. O plano para cada criança deve ser tratado diretamente com a escola e o profissional responsável.',
      ], review: 'Nutricionista e direção: verificar os procedimentos para restrições e comunicação, sem publicar detalhes operacionais desnecessários.' },
    ],
    related: [postSlugs.adaptacao, postSlugs.desfralde],
    review: 'Revisão obrigatória de nutricionista antes da publicação; identificar nome e qualificação e conferir a fonte oficial atual pertinente ao recorte.',
  },
  {
    slug: postSlugs.marcos, cluster: 'B', category: 'Desenvolvimento infantil',
    title: 'Marcos do desenvolvimento infantil de 0 a 5 anos, etapa por etapa',
    excerpt: 'Marcos do desenvolvimento infantil são referências para observar como a criança se movimenta, brinca, se comunica e convive. Não são um calendário rígido, um diagnóstico ou uma tabela de ingresso nas turmas.',
    status: 'draft', published: '', pillars: ['/bercario', '/maternal', '/pre-escola'], opening: bercario,
    sections: [
      { heading: 'De 0 a 1 ano: movimento e troca com quem cuida', paragraphs: [
        'Observe como o bebê reage a vozes e expressões, acompanha pessoas com o olhar, explora objetos e passa a experimentar movimentos novos. Em vez de marcar datas de forma isolada, registre o que ele faz em situações comuns, como durante a conversa ou a brincadeira.',
      ] },
      { heading: 'De 1 a 3 anos: explorar, comunicar e participar', paragraphs: [
        'As brincadeiras do dia a dia dão pistas sobre como a criança pede ajuda, imita gestos, experimenta palavras e tenta fazer algo por conta própria. Ela pode usar gestos, sons e palavras em momentos diferentes. Conte à equipe exemplos concretos, como a forma que encontrou para convidar alguém a brincar.',
      ], link: maternal },
      { heading: 'De 3 a 5 anos: brincar junto, contar e inventar', paragraphs: [
        'Preste atenção a como a criança cria histórias, assume papéis no faz de conta, combina regras com colegas ou busca outra maneira de resolver um problema. As oportunidades de observar essas experiências não são iguais em casa e na escola; vale reunir exemplos dos dois lugares.',
      ], link: jardim },
      { heading: 'Quando vale compartilhar uma preocupação?', paragraphs: [
        'Anote o que você observou, quando acontece e o que muda conforme o ambiente. Converse com a equipe pedagógica e leve as dúvidas sobre o desenvolvimento ao profissional de saúde que acompanha a criança. A perda de uma habilidade que a criança já usava merece ser relatada a esse profissional.',
      ], review: 'Coordenação: validar o recorte por idade e o vocabulário. Se forem incluídas idades esperadas para habilidades específicas ou interpretações clínicas, solicitar também revisão de profissional de saúde.' },
    ],
    related: [postSlugs.brincar],
    sources: [{ href: 'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-da-crianca/caderneta', label: 'Ministério da Saúde — Caderneta da Criança' }],
    review: 'Revisão obrigatória da coordenação pedagógica antes de publicar; registrar nome, função e data. As faixas são referências gerais, não equivalências oficiais de turmas.',
  },
  {
    slug: postSlugs.brincar, cluster: 'C', category: 'Experiências e aprendizagem',
    title: 'O brincar na educação infantil: por que brincar é aprender',
    excerpt: 'O brincar na educação infantil permite que as crianças experimentem ideias, criem histórias e façam descobertas com outras pessoas. Uma caixa que vira ônibus já pode abrir espaço para combinar papéis, testar soluções e ampliar o vocabulário.',
    status: 'draft', published: '', pillars: ['/proposta-pedagogica'], opening: proposta,
    sections: [
      { heading: 'O que a criança aprende brincando?', paragraphs: [
        'Ao inventar uma brincadeira, a criança toma decisões: que materiais usar, quem participa e o que fazer quando uma ideia não funciona. O adulto pode apoiar com uma pergunta, espaço ou materiais apropriados, sem decidir de antemão o que a criança deve produzir.',
        'A Base Nacional Comum Curricular (BNCC) apresenta as interações e a brincadeira como eixos da Educação Infantil. Não é preciso transformar toda brincadeira em exercício: explorar e criar também são formas de aprender.',
      ] },
      { heading: 'Como o brincar pode mudar de uma etapa para outra', paragraphs: [
        'Um bebê pode se interessar por sons e texturas em atividades acompanhadas. Crianças pequenas podem repetir gestos, inventar usos para objetos e brincar lado a lado. Na pré-escola, podem surgir narrativas mais longas de faz de conta e regras inventadas pelo grupo. São exemplos, não metas por idade.',
      ], link: maternal },
      { heading: 'Do espaço da escola ao Território de Aprendizagem', paragraphs: [
        'Observar folhas, comparar marcas no chão ou investigar sons de um lugar são exemplos de perguntas que podem nascer fora da sala. Na visita, pergunte como a equipe liga experiências de natureza, cultura e comunidade à proposta pedagógica.',
        'Vale perguntar também em que momentos entram os livros e recursos do Sistema Positivo e como eles dialogam com o que as crianças investigam e inventam.',
      ], link: { href: '/vida-na-escola', label: 'Conheça o Território de Aprendizagem e as atividades descritas em Vida na escola' },
      review: 'Coordenação: validar exemplos reais por etapa e como Território, metodologias ativas e Sistema Positivo aparecem nas experiências. Não atribuir à escola as sugestões gerais acima.' },
    ],
    related: [postSlugs.marcos],
    sources: [bncc],
  },
  {
    slug: 'seguranca-na-educacao-infantil', cluster: 'D', category: 'Segurança e cuidado',
    title: 'Segurança na escola infantil: perguntas para uma visita',
    excerpt: 'O que perguntar à equipe sobre espaços, entrada, saída e comunicação.',
    status: 'draft', published: '', pillars: ['/matriculas'],
    opening: { href: '/estrutura-e-espacos', label: 'Conheça os espaços da escola' },
    sections: [
      { heading: 'O que perguntar na visita', paragraphs: ['Peça à equipe que explique como organiza a chegada e a saída das crianças, quem acompanha os grupos nos espaços e como se comunica com a família diante de uma situação importante.'] },
      { heading: 'Conheça os ambientes', paragraphs: ['Observe os espaços da etapa da criança e peça informações sobre os procedimentos vigentes. O artigo final depende de verificação da direção e de responsável competente por segurança.'] },
    ],
    related: [],
  },
];

export const publishedPosts = posts.filter((post) => post.status === 'published');
