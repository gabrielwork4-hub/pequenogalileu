import type { IconName } from '../lib/icons';
import { facts } from './site';

/**
 * Conteúdo do site, na linha do informativo "Apresentação 2027" da escola (recebido em 02/12/2026).
 * Os textos são da própria escola, com correções de digitação e sem os trechos que não devem ir ao ar:
 * valores, "do Berçário ao Ensino Médio", "25 anos" (sem ano de fundação), superlativos sobre o Positivo
 * e a frase sobre "relação saudável com a alimentação" (tema de saúde, depende de revisão técnica).
 * Referência dos itens pendentes: central-galileu/3-documentos-da-escola/CONFERENCIAS-COM-A-ESCOLA.md
 */

export const lema = { frase: 'Somos eternos aprendizes', complemento: 'porque aprender é para a vida' };

export interface Etapa {
  id: string;
  nome: string;
  pagina: string;
  ancora: string;
  icone: IconName;
  foto?: { name: string; alt: string; ilustrativa?: boolean };
  resumo: string;
  texto: string;
}

export const etapas: Etapa[] = [
  {
    id: 'bercario', nome: 'Berçário', pagina: 'bercario', ancora: '', icone: 'heart',
    foto: { name: 'estimulacao-bercario-galileu.webp', alt: 'Piso azul acolchoado e formas geométricas coloridas suspensas' },
    resumo: 'Cuidamos com carinho dos bebês, em um ambiente seguro e acolhedor, com atividades sensoriais e estímulos gentis.',
    texto: 'No Berçário, cuidamos com carinho dos bebês, proporcionando um ambiente seguro e acolhedor. Com atividades sensoriais e estímulos gentis, nossos pequeninos começam a explorar o mundo ao seu redor, desenvolvendo laços afetivos essenciais.',
  },
  {
    id: 'mini-maternal', nome: 'Mini Maternal', pagina: 'maternal', ancora: '#mini-maternal', icone: 'leaf',
    foto: { name: 'sala-aula-galileu.webp', alt: 'Sala colorida com parede de peças de montar e mesas infantis', ilustrativa: true },
    resumo: 'A curiosidade floresce: brincadeiras interativas estimulam o desenvolvimento motor e cognitivo, a socialização e a independência.',
    texto: 'Na fase do Mini Maternal, a curiosidade floresce! Estimulamos o desenvolvimento motor e cognitivo por meio de brincadeiras interativas, promovendo a socialização e a independência em um ambiente alegre e adaptado às necessidades dessa faixa etária.',
  },
  {
    id: 'maternal-i-e-ii', nome: 'Maternal I e II', pagina: 'maternal', ancora: '#maternal-i-e-ii', icone: 'book',
    foto: { name: 'sala-aula-mural.webp', alt: 'Sala de aula infantil com mesas pequenas e mural ilustrado de livro, foguete e letras', ilustrativa: true },
    resumo: 'A aprendizagem ganha vida: abordagens pedagógicas criativas para começar a desbravar o universo das letras e números.',
    texto: 'No Maternal, a aprendizagem ganha vida! Com abordagens pedagógicas criativas, nossas crianças começam a desbravar o universo das letras e números, desenvolvendo habilidades fundamentais para uma jornada educacional sólida.',
  },
  {
    id: 'jardim', nome: 'Jardim I e II', pagina: 'pre-escola', ancora: '', icone: 'star',
    foto: { name: 'exploracao-materiais-naturais.webp', alt: 'Crianças exploram folhas e galhos espalhados no chão da sala', ilustrativa: true },
    resumo: 'Uma abordagem pedagógica envolvente promove o desenvolvimento integral, estimulando a curiosidade e a socialização.',
    texto: 'No Jardim, cultivamos mentes brilhantes e corações vibrantes! Com uma abordagem pedagógica envolvente, promovemos o desenvolvimento integral. Estimulamos a curiosidade, a socialização e as habilidades acadêmicas, preparando-os para a próxima etapa educacional com confiança e entusiasmo.',
  },
];

export const propostaTextos = {
  missao: 'No coração do Pequeno Galileu, pensamos no poder transformador de cada aluno, buscando formar seres humanos independentes, equilibrados e conscientes. Nossa missão transcende o ensino tradicional: é uma jornada de construção de cidadãos comprometidos com valores éticos, morais e cristãos.',
  identidade: 'Como uma comunidade que valoriza a igualdade, respeitamos as singularidades de cada aluno, seguindo uma filosofia educacional cristã reformada.',
  metodologias: 'Abraçamos as metodologias ativas, promovendo um ambiente educacional dinâmico e participativo. Nossa abordagem coloca a criança no centro do aprendizado, incentivando a curiosidade, a experimentação e a colaboração.',
  territorios: 'Exploramos Territórios de Aprendizagem, reconhecendo que o conhecimento se expande para além das quatro paredes da sala de aula. Integramos o ambiente ao redor, transformando o mundo em uma extensão do aprendizado, onde a natureza, a comunidade e a cultura se tornam elementos essenciais na formação de nossos pequenos cidadãos do mundo.',
  comunidade: 'O Pequeno Galileu é mais do que uma escola: é uma comunidade de aprendizado dedicada ao crescimento integral de nossos alunos.',
};

export const positivo = {
  intro: 'Acreditamos que o material didático deve ser mais do que um apoio às aulas: ele precisa inspirar, conectar e transformar. Por isso, adotamos o Sistema Positivo de Ensino.',
  livros: 'Os livros trazem conteúdos claros, objetivos e conectados à realidade dos alunos, pensados para estimular a reflexão e despertar a curiosidade.',
  plataforma: 'Além dos livros, o Positivo oferece uma plataforma digital interativa que amplia as possibilidades de estudo dentro e fora da sala de aula, favorecendo a autonomia, a responsabilidade, a criatividade e o pensamento crítico.',
  suporte: 'O sistema também oferece suporte aos professores e às famílias, com transparência, acompanhamento e confiança em cada etapa do processo educativo.',
  pilares: [
    { icon: 'chat' as IconName, title: 'Inovação e tecnologia', text: 'Recursos digitais e interativos que aproximam os alunos da realidade atual, tornando o aprendizado mais dinâmico e conectado.' },
    { icon: 'leaf' as IconName, title: 'Metodologias ativas', text: 'Aulas que incentivam a prática e a reflexão, colocando o estudante como protagonista na construção do conhecimento.' },
    { icon: 'heart' as IconName, title: 'Desenvolvimento integral', text: 'Formação que vai além do conteúdo, fortalecendo competências cognitivas e socioemocionais de forma equilibrada.' },
    { icon: 'globe' as IconName, title: 'Futuro e cidadania', text: 'Educação que prepara para os desafios do mundo atual, unindo conhecimento, ética e responsabilidade social.' },
  ],
};

export const territorio = {
  title: 'Território de Aprendizagem',
  text: 'Descobrimos além dos livros! Exploramos a comunidade, a natureza e a cultura, transformando o mundo ao nosso redor em uma extensão do aprendizado.',
};

const notaEtapasAtendidas = 'Consulte a secretaria sobre as etapas atendidas.';

export const escolaDaInteligencia = {
  title: 'Escola da Inteligência',
  resumo: 'A Escola da Inteligência (EI) integra a proposta socioemocional da escola, com foco em gestão das emoções, empatia, autoconhecimento e convivência.',
  nota: notaEtapasAtendidas,
  pilares: [
    { icon: 'chat', title: 'Gestão das emoções', text: 'Reconhecer e nomear o que se sente e aprender formas de se expressar.' },
    { icon: 'heart', title: 'Empatia', text: 'Escutar o outro e perceber que as pessoas podem sentir e pensar de formas diferentes.' },
    { icon: 'star', title: 'Autoconhecimento', text: 'Perceber os próprios sentimentos, gostos e necessidades.' },
    { icon: 'users', title: 'Convivência', text: 'Praticar diálogo, cooperação e respeito nas relações do dia a dia.' },
  ] satisfies { icon: IconName; title: string; text: string }[],
};

export const eventos: { icon: IconName; title: string; text: string }[] = [
  { icon: 'star', title: 'Expo Galileu', text: 'A criatividade ganha vida! Nossos pequenos exibem suas conquistas em uma exposição envolvente, destacando o brilho único de cada aprendizado.' },
  { icon: 'heart', title: 'Mostra Cultural e Ação Global', text: 'Cultivamos cidadãos conscientes! Na Ação Global, promovemos valores sociais e solidariedade, mobilizando nossos pequenos em iniciativas que fazem a diferença em suas comunidades.' },
  { icon: 'trophy', title: 'Copinha Galileu', text: 'Celebramos a alegria do esporte! A Copinha é um momento de diversão, camaradagem e aprendizado por meio de atividades esportivas para os pequenos atletas.' },
  { icon: 'calendar', title: 'Semana das Crianças', text: 'Uma semana dedicada à magia e à alegria! Celebramos a infância com atividades lúdicas, surpresas encantadoras e momentos especiais para nossos pequenos exploradores.' },
  { icon: 'users', title: 'Festa da Família', text: 'Um arco-íris de diversão! Celebramos a criatividade e a alegria, e as crianças se envolvem em atividades coloridas e contagiantes.' },
];

export const atividadeSocioemocional = { icon: 'chat' as const, title: escolaDaInteligencia.title, text: escolaDaInteligencia.resumo, tag: escolaDaInteligencia.nota };
export const atividadeBiblioteca = { icon: 'book' as const, title: 'Biblioteca', text: 'Folhear livros, ouvir histórias e descobrir personagens são convites à leitura desde a primeira infância.' };
export const atividadeLudoterapia = { icon: 'heart' as const, title: 'Sala da Ludoterapia', text: 'Um espaço da escola para brincar e se expressar.', tag: notaEtapasAtendidas };

export const espacosEmFotos: { id: string; title: string; homeTitle?: string; text: string; icon: IconName; photo: { name: string; alt: string } }[] = [
  { id: 'bercario', title: 'Berçário', text: 'O berçário é dedicado ao cuidado dos bebês.', icon: 'heart', photo: { name: 'bercario-galileu.webp', alt: 'Berços brancos e assentos baixos com almofadas coloridas' } },
  { id: 'horta', title: 'Horta', homeTitle: 'Horta e Horticultura', text: 'As crianças plantam, regam e observam as plantas crescerem em uma vivência de horticultura ligada ao Território de Aprendizagem.', icon: 'leaf', photo: { name: 'horta-galileu.webp', alt: 'Crianças com lupas ao redor de um canteiro com bordas de madeira' } },
  { id: 'atelie-de-artes', title: 'Ateliê de artes', text: 'As crianças exploram cores, formas e materiais nas atividades de arte.', icon: 'star', photo: { name: 'espaco-maker-culinaria-galileu.webp', alt: 'Mesa em U diante de um mural com arco-íris no ateliê de artes' } },
  { id: 'sala-das-profissoes', title: 'Sala das Profissões', text: 'As crianças assumem papéis e exploram situações do cotidiano ao brincar de mercadinho, feirinha e oficina.', icon: 'users', photo: { name: 'sala-das-profissoes-galileu.webp', alt: 'Mercadinho, feirinha e oficina de faz de conta sobre um piso colorido' } },
  { id: 'sala-da-ludoterapia', ...atividadeLudoterapia, text: 'As crianças encontram um espaço para brincar e se expressar.', photo: { name: 'sala-ludoterapia-galileu.webp', alt: 'Lousa digital com moldura laranja, tapete roxo e brinquedos sobre bancos coloridos' } },
];

export const atividades: { icon: IconName; title: string; text: string; tag?: string }[] = [
  { icon: 'globe', title: 'PES English', text: 'Ensino bilíngue, com aulas dinâmicas focadas na conversação para preparar os alunos para o mundo.' },
  atividadeSocioemocional,
  { icon: 'heart', title: 'Devocional', text: 'Integrando valores e espiritualidade, o Devocional oferece momentos de reflexão, criando um ambiente acolhedor.' },
  { icon: 'star', title: 'Ballet', text: 'Explorando a arte do movimento, as aulas de ballet cultivam elegância, expressão corporal e apreciação artística.' },
  { icon: 'music', title: 'Musicalização infantil', text: 'Harmonizando o aprendizado, a musicalização estimula a expressão criativa, desenvolvendo habilidades cognitivas e emocionais.' },
  { icon: 'shield', title: 'Judô', text: 'Promovendo autodefesa e confiança, o judô desenvolve coordenação motora e disciplina física.' },
  { icon: 'chef', title: 'Culinária', text: 'Medir, misturar e explorar texturas ao preparar receitas em grupo são oportunidades de praticar a autonomia e a coordenação motora.' },
  { icon: 'leaf', title: 'Horticultura', text: 'Plantar, regar e observar o crescimento das plantas liga o cuidado com a horta ao Território de Aprendizagem.' },
  { icon: 'star', title: 'Espaço Maker', text: 'Experimentar materiais, construir e testar ideias com as próprias mãos ajuda a encontrar soluções criativas para pequenos desafios.' },
  atividadeBiblioteca,
  { icon: 'users', title: 'Sala das Profissões', text: 'Brincar de mercadinho, feirinha e oficina enquanto se exploram diferentes profissões.' },
  atividadeLudoterapia,
];

export const documentos = {
  responsaveis: ['RG e CPF', 'Comprovante de residência', 'Certidão de nascimento ou casamento'],
  aluno: ['RG', 'Certidão de nascimento', 'Carteira de vacina atualizada', 'Carteira do convênio ou do SUS', '2 fotos 3x4', 'Documento comprobatório de vacinação em dia (DVA)'],
  escolares: ['Declaração de escolaridade', 'Histórico escolar', 'Declaração de transferência', 'Carta de adimplência do colégio anterior, no caso de escola privada'],
};

/**
 * Páginas de etapa. O site mantém três endereços (/bercario, /maternal, /pre-escola) porque é assim que as famílias
 * pesquisam; os grupos usam os nomes da escola. O Maternal reúne o Mini Maternal e o Maternal I e II.
 * A idade só aparece quando confirmada (ver `facts`).
 */
export const programs = {
  bercario: {
    title: 'Berçário',
    h1: 'Berçário no Rio Pequeno',
    seoTitle: 'Berçário no Rio Pequeno',
    grupos: 'Berçário',
    age: facts.ageBercario.value,
    ageConfirmed: facts.ageBercario.confirmed,
    seoDescription: 'Conheça o berçário de O Pequeno Galileu, no Rio Pequeno: cuidado com carinho, atividades sensoriais e vínculo. Solicite uma visita.',
    intro: 'O Berçário do Pequeno Galileu recebe os bebês com carinho, em um ambiente seguro e acolhedor. Conheça a etapa e solicite uma visita.',
    secoes: [etapas[0]],
    questions: ['Como a equipe organiza os primeiros dias?', 'Como são compartilhadas as informações sobre o bebê?', 'Quais ambientes são usados pelo grupo?'],
  },
  maternal: {
    title: 'Maternal',
    h1: 'Escola maternal no Rio Pequeno',
    seoTitle: 'Mini Maternal e Maternal I e II no Rio Pequeno',
    grupos: 'Mini Maternal · Maternal I e II',
    age: facts.ageMaternal.value,
    ageConfirmed: facts.ageMaternal.confirmed,
    seoDescription: 'Conheça o Mini Maternal e o Maternal I e II de O Pequeno Galileu, no Rio Pequeno: brincadeiras, linguagem e independência. Solicite uma visita.',
    intro: 'O Pequeno Galileu atende o Mini Maternal e o Maternal I e II: etapas em que a curiosidade floresce e a aprendizagem ganha vida. Conheça cada uma e solicite uma visita.',
    secoes: [etapas[1], etapas[2]],
    questions: ['Como os grupos do Mini Maternal e do Maternal são organizados?', 'Como a escola conversa com a família sobre o desfralde?', 'Quais experiências e espaços fazem parte da rotina?'],
  },
  'pre-escola': {
    title: 'Pré-escola',
    h1: 'Pré-escola no Rio Pequeno',
    seoTitle: 'Pré-escola (Jardim I e II) no Rio Pequeno',
    grupos: 'Jardim I e II',
    age: facts.agePreEscola.value,
    ageConfirmed: facts.agePreEscola.confirmed,
    seoDescription: 'Conheça a pré-escola de O Pequeno Galileu, no Rio Pequeno: o Jardim I e II, com desenvolvimento integral, curiosidade e socialização. Solicite uma visita.',
    intro: 'A pré-escola do Pequeno Galileu é o Jardim I e II, etapa que cultiva a curiosidade, a socialização e o desenvolvimento integral. Conheça a etapa e solicite uma visita.',
    secoes: [etapas[3]],
    questions: ['Quais são as turmas e as idades atendidas?', 'Como são documentadas as experiências das crianças?', 'Como a escola conversa sobre a transição para o Ensino Fundamental?'],
  },
};
