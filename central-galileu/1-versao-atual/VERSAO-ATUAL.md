# Versão atual do site

**Registrada em:** 03/12/2026 · **Publicado na `main` em 03/12/2026:** `6040d99` (branch de trabalho: `claude/beautiful-curie-y5l67a`) · **Último commit de código:** `afa1e52`

> **Publicação:** em 03/12/2026 a `main` foi atualizada (`2f336b4` para `6040d99`) e o GitHub Actions publicou a prévia em `https://gabrielwork4-hub.github.io/pequenogalileu/`. O deploy terminou com sucesso. A prévia continua com `noindex` e com o aviso "Prévia com informações provisórias". Os textos ainda **não têm aprovação da direção**.

## Verificação feita nesta data

| Teste | Resultado |
| --- | --- |
| `npm run build` | Passou: **20 páginas** HTML (as 19 anteriores mais `/vida-na-escola`), além de `robots.txt`, `rss.xml` e `sitemap-index.xml`. A rota de guia de componentes não é gerada. |
| `npm run check` (tipos) | 0 erros, 0 avisos, 0 sugestões. |
| Links internos | 966 conferidos nas 20 páginas, com as âncoras (`#documentos`, `#mini-maternal`…): **0 quebrados**. |
| Acessibilidade (axe-core, WCAG 2.1 A e AA e boas práticas) | **0 violações** em 18 rotas, em celular e desktop. |
| Varredura do site gerado | Nenhum valor em reais, nenhuma idade provisória e nenhum dos trechos que ficaram de fora (ver abaixo). |
| Desempenho (celular simulado, rede Slow 4G, CPU 4x) | Home: LCP de 1.396 ms para cerca de **850 ms**; imagens de 770 KB para **80 KB**; **0** pedidos a domínios externos; CLS de **0,0015**. |
| Cenários de lançamento (cópias descartáveis) | Com `preview: false` e dados não confirmados o build **falha**; com tudo confirmado publica na raiz com `index,follow`; com contato confirmado o WhatsApp e o telefone aparecem. |
| Simulação do build do GitHub Actions (subpasta `/pequenogalileu`) | 22 rotas e 114 arquivos percorridos em navegador: **0** erros de rede, de console ou imagens quebradas; 966 links internos e âncoras sem quebra; a imagem de compartilhamento aponta para o endereço da prévia. |
| Deploy no GitHub Pages | Fluxo "Publicar prévia no GitHub Pages": build e deploy **com sucesso** ("Reported success"). Não consegui abrir o endereço a partir da sessão (o proxy bloqueia o `github.io`); a confirmação é a do relatório do deploy. |

## O site na linha do informativo

Decisão de 03/12/2026: **valores não serão publicados** e a estrutura segue o informativo da escola (Apresentação 2027). A ordem do material virou a ordem do site:

| Informativo | No site |
| --- | --- |
| Capa: etapas e lema | Home: abertura, faixa de confiança e cartões das quatro etapas |
| Bem-vindos e proposta pedagógica | `/a-escola` e `/proposta-pedagogica` (missão, identidade cristã, metodologias ativas, Território de Aprendizagem) |
| Material didático | Seção "Sistema Positivo" em `/proposta-pedagogica` |
| Ensino: Berçário, Mini Maternal, Maternal I e II, Jardim I e II | `/bercario`, `/maternal` (Mini Maternal e Maternal I e II), `/pre-escola` (Jardim I e II) |
| Acontece no Galileu e Diferenciais | Página nova `/vida-na-escola` |
| Matrícula, informações e horário | `/matriculas`: períodos, documentos e como começar |
| Valores | **Fora do site**; vagas e condições pela secretaria |
| Contato | `/contato` e rodapé |

**Textos da escola, com ajustes.** Corrigi digitação e deixei de fora: valores, "do Berçário ao Ensino Médio", "25 anos" (sem ano de fundação), o superlativo sobre o Positivo ("um dos mais completos do Brasil"), a frase de culinária sobre "relação saudável com a alimentação" (tema de saúde) e o nome "Festa das Cores". Ainda **não têm aprovação da direção**.

## Observação sobre o fluxo interno do GitHub

Em cada envio à `main` aparece uma segunda execução, "pages build and deployment", que **falha** no passo "Build with Jekyll" (o Jekyll tenta ler os arquivos `.astro`). Isso acontece desde 02/10/2026 (6 de 6 execuções) e **não afeta a publicação**, que é feita pelo nosso fluxo. Para encerrar o ruído, o dono do repositório pode trocar em Settings, Pages, Source, para "GitHub Actions". **Não adicionar um arquivo `.nojekyll`:** com a origem atual, isso faria o GitHub publicar os arquivos brutos do repositório por cima do site.

## Tecnologia

- **Astro 5**, saída estática, TypeScript. Sem banco de dados nem servidor.
- **Fontes** Literata e Plus Jakarta Sans hospedadas junto do site (`@fontsource`), com pré-carregamento. Sem pedidos ao Google Fonts.
- **Imagens** processadas no build: fotos em `src/assets/escola/`, logo em `src/assets/logo-galileu.png`, publicadas em WebP e vários tamanhos.
- **Conteúdo:** `src/data/conteudo.ts` guarda os textos do informativo; `src/data/site.ts` guarda os dados da escola com "confirmado ou não".
- **Publicação:** `.github/workflows/deploy-pages.yml` publica no GitHub Pages a cada push na `main`.

## Como o lançamento funciona

Existe **um interruptor**: `site.config.json`, campo `"preview"`.

| `preview` | O que acontece |
| --- | --- |
| `true` (hoje) | Prévia. `noindex`, avisos de dados provisórios e, no GitHub Actions, publicação em `/pequenogalileu`. |
| `false` | Site oficial. Publica na raiz do domínio, indexável. **O build só passa se todos os dados obrigatórios de `src/data/site.ts` estiverem com `confirmed: true`.** |

Para lançar: confirmar cada dado em `src/data/site.ts`, preencher o WhatsApp certo, trocar `preview` para `false`, apontar o domínio no GitHub Pages e conferir. Lista completa em [03 SEO orgânico](../6-planejamento/03-seo-organico.md), seção "Lançamento".

## Dados da escola e confirmação

Os dados vêm do material recebido em 02/12/2026. Telefone, WhatsApp e e-mail só aparecem, e o botão de WhatsApp só liga, quando os três estiverem confirmados. As idades ainda não aparecem no site. As idades e o Instagram não bloqueiam o lançamento.

| Dado | Valor no código | Observação |
| --- | --- | --- |
| Telefone | (11) 3719-1646 | Igual em todo o material. |
| WhatsApp | vazio | Dois números diferentes no material; aguardando a escola. |
| E-mail | secretariagalileu@colegiojjr.com.br | Domínio do Colégio JJR; confirmar se é o público. |
| Endereço | Rua Miguel Sevílio, 175 — Rio Pequeno, São Paulo/SP, CEP 05379-180 | CEP aprovado por Gabriel; complemento pendente. |
| Períodos | Meio período: manhã 8h às 12h ou tarde 13h às 17h; integral a combinar | Aparecem em Matrículas e, quando for o lançamento, no cabeçalho. |
| Turmas | Berçário; Mini Maternal; Maternal I e II; Jardim I e II | Une a capa e a página 4 do informativo, que divergem. Aguardando a lista oficial. |
| Idades das etapas | Provisórias, **não exibidas** | O material não informa idades. |
| Instagram | [@o_pequenogalileu](https://www.instagram.com/o_pequenogalileu/) | Confirmado por Gabriel em 07/12/2026; exibido no rodapé, em Contato e no `sameAs` do Preschool. |

## Imagens e marca

- **Fotos:** 7 imagens em `src/assets/escola/`. As duas fotos com crianças estão autorizadas (03/12/2026). Faltam legendas e a identificação dos ambientes; fotos novas dependem de autorização.
- **Cartões de etapas:** o Berçário usa a foto identificada da sua sala de estimulação. Mini Maternal, Maternal I e II e Jardim I e II usam ícones até haver fotos identificadas; indique-as no campo `foto` da etapa em `src/data/conteudo.ts`. As imagens de Biblioteca e Ludoterapia também aguardam identificação.
- **Componente `Photo`:** para usar uma foto nova, colocar o arquivo em `src/assets/escola/` e chamar o componente com o nome e o texto alternativo.
- **Logo:** o texto curvo é cinza-escuro sobre fundo transparente e some em fundo escuro; no rodapé o logo fica num selo branco. O plano prevê a versão oficial com as letras em preto.
- **Imagens mock sem uso:** `public/images/mocks/home-mock-1..4.jpg` continuam no projeto (ver M-07).

## Mapa das páginas

| Rota | Arquivo | Ficha de conteúdo |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | [01](../4-conteudo-das-paginas/01-inicio.md) |
| `/bercario`, `/maternal`, `/pre-escola` | `src/pages/[program].astro` + `src/data/conteudo.ts` | [02](../4-conteudo-das-paginas/02-bercario.md), [03](../4-conteudo-das-paginas/03-maternal.md), [04](../4-conteudo-das-paginas/04-pre-escola.md) |
| `/matriculas` | `src/pages/matriculas.astro` | [05](../4-conteudo-das-paginas/05-matriculas.md) |
| `/agendar-visita` | `src/pages/agendar-visita.astro` | [06](../4-conteudo-das-paginas/06-agendar-visita.md) |
| `/contato` | `src/pages/contato.astro` | [07](../4-conteudo-das-paginas/07-contato.md) |
| `/a-escola` | `src/pages/a-escola.astro` | [08](../4-conteudo-das-paginas/08-a-escola.md) |
| `/proposta-pedagogica` | `src/pages/proposta-pedagogica.astro` | [09](../4-conteudo-das-paginas/09-proposta-pedagogica.md) |
| `/rotina-e-cuidados` | `src/pages/rotina-e-cuidados.astro` (fora do menu principal) | [10](../4-conteudo-das-paginas/10-rotina-e-cuidados.md) |
| `/estrutura-e-espacos` | `src/pages/estrutura-e-espacos.astro` | [11](../4-conteudo-das-paginas/11-estrutura-e-espacos.md) |
| `/duvidas-frequentes` | `src/pages/duvidas-frequentes.astro` | [12](../4-conteudo-das-paginas/12-duvidas-frequentes.md) |
| `/blog` e 3 artigos | `src/pages/blog/` + `src/data/site.ts` | [13](../4-conteudo-das-paginas/13-blog-e-artigos.md) |
| `/privacidade`, `/termos-de-uso` | `src/pages/privacidade.astro`, `termos-de-uso.astro` | [14](../4-conteudo-das-paginas/14-privacidade-e-termos.md) |
| `/vida-na-escola` | `src/pages/vida-na-escola.astro` | [15](../4-conteudo-das-paginas/15-vida-na-escola.md) |
| `/404` | `src/pages/404.astro` | Sem pendência de conteúdo. |

## Como rodar no computador

```bash
npm ci
npm run dev      # abre em http://localhost:4321 ; guia de componentes em /dev/componentes
npm run build    # gera a pasta dist/
npm run check    # confere tipos
```

Use Node.js 22, a mesma versão do workflow de publicação.

## Pacote para a Área de Trabalho

`gerar-pacote.sh`, nesta pasta, monta um `.zip` com a central do projeto e uma cópia do código desta versão em `1-versao-atual/codigo-do-site/`. Detalhes no [LEIA-ME](../LEIA-ME.md).
