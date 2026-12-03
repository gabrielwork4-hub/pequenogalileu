# Versão atual do site

**Registrada em:** 02/12/2026 · **Versão:** `2f336b4` — "refine homepage contrast", de 13/11/2026 · **Branch:** `main` (igual a `origin/main`)

## Verificação feita nesta data

| Teste | Resultado |
| --- | --- |
| `npm ci` + `npm run build` | Passou: 19 páginas HTML geradas, além de `robots.txt`, `rss.xml` e `sitemap-index.xml`. |
| `npm run check` (tipos Astro/TypeScript) | Passou: 27 arquivos, 0 erros, 0 avisos, 0 sugestões. |
| Prévia publicada no GitHub Pages | **Não verificada.** O workflow publica ao receber push na `main`; esta sessão não conseguiu consultar o estado da publicação. |

## Tecnologia

- **Astro 5**, saída estática, TypeScript, CSS próprio (`src/styles/global.css` e `brand-refinement.css`). Não há banco de dados nem servidor.
- **Publicação:** `.github/workflows/deploy-pages.yml` publica a prévia no GitHub Pages a cada push na `main`. O endereço oficial previsto é `https://www.opequenogalileu.com` (campo `site.url`); o domínio ainda não é o destino da publicação.
- **Dados centrais** do site ficam em `src/data/site.ts`: contatos, navegação, texto das três etapas e lista de artigos.

## Estado de prontidão

| Chave ou comportamento | Hoje | Significado |
| --- | --- | --- |
| `site.preview` | `true` | O site inteiro sai com `noindex` e mostra "Prévia com informações provisórias" no topo e no rodapé. |
| `site.contactReady` | `false` | Telefone, WhatsApp e e-mail não são exibidos nem clicáveis; aparece "Canais em validação com a escola". |
| Formulário de visita | Desativado | O botão está bloqueado e nenhum dado é enviado. |
| Artigos do blog | 3 rascunhos | Ficam com `noindex` e fora do RSS e do sitemap. Os três cartões de rascunho ainda aparecem na home. |

## Dados que ainda são provisórios no código

| Dado | Valor no código | Situação |
| --- | --- | --- |
| Telefone | `(11) 9999-9999` | Fictício. |
| WhatsApp | `5511999999999` | Fictício. |
| E-mail | `contato@opequenogalileu.com.br` | Não confirmado. |
| Endereço | Rua Miguel Sevílio, 175 — Rio Pequeno, São Paulo/SP | Observado em perfis públicos; falta CEP, complemento e confirmação da escola. |
| Horário | Segunda a sexta, das 7h às 19h | Não confirmado. |
| Idades das etapas | Berçário "a partir de 4 meses", Maternal "1 a 3 anos", Pré-escola "3 a 5 anos" | Não confirmadas pela coordenação. |

**O que o material da escola mostra (recebido em 02/12/2026):** o telefone fixo (11) 3719-1646 aparece igual em todo o material; o WhatsApp aparece com dois números diferentes; a escola informa períodos de meio período (8h às 12h ou 13h às 17h) e integral à combinar, e não o horário provisório do site; chama suas turmas de Berçário, Mini Maternal, Maternal I e II e Jardim I e II, sem informar idades. Detalhes e perguntas em [Conferências com a escola](../3-documentos-da-escola/CONFERENCIAS-COM-A-ESCOLA.md). O código **não foi alterado** por causa disso.

## Imagens e marca

- **Fotos da escola:** 7 imagens em WebP (`src/assets/escola/`, publicadas em vários tamanhos pelo componente `Photo`), usadas na home e na galeria de espaços. Falta confirmar **autorização de uso**, legendas e identificação dos ambientes. Há fotos com crianças, o que exige autorização documentada.
- **Logo:** `src/assets/logo-galileu.png` (o build gera as versões pequenas; o original pesa 710 KB). O plano prevê escurecer as letras apagadas, sem mexer no menino nem na composição.
- **Imagens mock sem uso:** `public/images/mocks/home-mock-1..4.jpg` não são mais referenciadas por nenhuma página.
- **Imagem de compartilhamento (redes sociais):** é o `public/og-default.jpg` (1200 × 630), com a foto de uma sala sem crianças, o logo e o nome da escola.

## Mapa das páginas

| Rota | Arquivo | Ficha de conteúdo |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | [01](../4-conteudo-das-paginas/01-inicio.md) |
| `/bercario` | `src/pages/[program].astro` + `src/data/site.ts` | [02](../4-conteudo-das-paginas/02-bercario.md) |
| `/maternal` | idem | [03](../4-conteudo-das-paginas/03-maternal.md) |
| `/pre-escola` | idem | [04](../4-conteudo-das-paginas/04-pre-escola.md) |
| `/matriculas` | `src/pages/matriculas.astro` | [05](../4-conteudo-das-paginas/05-matriculas.md) |
| `/agendar-visita` | `src/pages/agendar-visita.astro` | [06](../4-conteudo-das-paginas/06-agendar-visita.md) |
| `/contato` | `src/pages/contato.astro` | [07](../4-conteudo-das-paginas/07-contato.md) |
| `/a-escola` | `src/pages/a-escola.astro` | [08](../4-conteudo-das-paginas/08-a-escola.md) |
| `/proposta-pedagogica` | `src/pages/proposta-pedagogica.astro` | [09](../4-conteudo-das-paginas/09-proposta-pedagogica.md) |
| `/rotina-e-cuidados` | `src/pages/rotina-e-cuidados.astro` | [10](../4-conteudo-das-paginas/10-rotina-e-cuidados.md) |
| `/estrutura-e-espacos` | `src/pages/estrutura-e-espacos.astro` | [11](../4-conteudo-das-paginas/11-estrutura-e-espacos.md) |
| `/duvidas-frequentes` | `src/pages/duvidas-frequentes.astro` | [12](../4-conteudo-das-paginas/12-duvidas-frequentes.md) |
| `/blog` e 3 artigos | `src/pages/blog/` + `src/data/site.ts` | [13](../4-conteudo-das-paginas/13-blog-e-artigos.md) |
| `/privacidade`, `/termos-de-uso` | `src/pages/privacidade.astro`, `termos-de-uso.astro` | [14](../4-conteudo-das-paginas/14-privacidade-e-termos.md) |
| `/404` | `src/pages/404.astro` | Sem pendência de conteúdo. |

## Como rodar no computador

```bash
npm ci
npm run dev      # abre em http://localhost:4321
npm run build    # gera a pasta dist/
npm run check    # confere tipos
```

Use Node.js 22, a mesma versão do workflow de publicação.

## Pacote para a Área de Trabalho

`gerar-pacote.sh`, nesta pasta, monta um `.zip` com a central do projeto e uma cópia do código desta versão em `1-versao-atual/codigo-do-site/`. Detalhes no [LEIA-ME](../LEIA-ME.md).
