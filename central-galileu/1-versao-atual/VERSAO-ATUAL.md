# Versão atual do site

**Registrada em:** 03/12/2026 · **Branch de trabalho:** `claude/beautiful-curie-y5l67a` · **Último commit:** `b71189d`

> **Atenção:** a `main` continua em `2f336b4` (13/11/2026). O GitHub Pages publica a partir da `main`, então **a prévia pública ainda não mostra** nada do que está descrito abaixo. As mudanças ficam na branch de trabalho até você decidir juntá-las à `main`.

## Verificação feita nesta data

| Teste | Resultado |
| --- | --- |
| `npm run build` | Passou: 19 páginas HTML, além de `robots.txt`, `rss.xml` e `sitemap-index.xml`. A rota de guia de componentes não é gerada. |
| `npm run check` (tipos) | 0 erros, 0 avisos, 0 sugestões (30 arquivos). |
| Acessibilidade (axe-core, WCAG 2.1 A e AA e boas práticas) | **0 violações** em 17 rotas, em celular e desktop. Antes: 2 (contraste do rodapé; nome do link da marca). |
| Link "Pular para o conteúdo" | Funciona com o teclado. |
| Desempenho (celular simulado, rede Slow 4G, CPU 4x) | Home: LCP de 1.396 ms para **800 ms**; imagens de 770 KB para **80 KB**. Berçário: imagens de 710 KB para **25 KB**. Pedidos a domínios externos: de 2 para **0**. |
| Cenários de lançamento (cópias descartáveis) | Com `preview: false` e dados não confirmados o build **falha**; com tudo confirmado publica na raiz com `index,follow`; com contato confirmado o WhatsApp e o telefone aparecem. |
| Prévia publicada no GitHub Pages | Não verificada (e, como a `main` não mudou, ela não reflete esta versão). |

## Tecnologia

- **Astro 5**, saída estática, TypeScript. Sem banco de dados nem servidor.
- **Fontes** Literata e Plus Jakarta Sans hospedadas junto do site (`@fontsource`), com pré-carregamento. O site não faz mais pedidos ao Google Fonts.
- **Imagens** processadas no build (`astro:assets`): fotos em `src/assets/escola/` e logo em `src/assets/logo-galileu.png`, publicados em WebP e em vários tamanhos.
- **Publicação:** `.github/workflows/deploy-pages.yml` publica no GitHub Pages a cada push na `main`.

## Como o lançamento funciona

Existe **um interruptor**: `site.config.json`, campo `"preview"`.

| `preview` | O que acontece |
| --- | --- |
| `true` (hoje) | Prévia. `noindex`, avisos de dados provisórios e, no GitHub Actions, publicação em `/pequenogalileu`. |
| `false` | Site oficial. Publica na raiz do domínio, indexável. **O build só passa se todos os dados de `src/data/site.ts` estiverem com `confirmed: true`.** |

Para lançar: confirmar cada dado em `src/data/site.ts` (campo `confirmed`), preencher o WhatsApp certo, trocar `preview` para `false`, apontar o domínio no GitHub Pages e conferir. A lista completa está em [03 SEO orgânico](../6-planejamento/03-seo-organico.md), seção "Lançamento".

## Dados da escola e confirmação

Todos vêm do material recebido em 02/12/2026 e estão **como não confirmados**. Telefone, WhatsApp e e-mail só aparecem no site, e o botão de WhatsApp só liga, quando os três estiverem confirmados.

| Dado | Valor no código | Observação |
| --- | --- | --- |
| Telefone | (11) 3719-1646 | Igual em todo o material. |
| WhatsApp | vazio | Dois números diferentes no material; aguardando a escola. |
| E-mail | secretariagalileu@colegiojjr.com.br | Domínio do Colégio JJR; confirmar se é o público. |
| Endereço | Rua Miguel Sevílio, 175 — Rio Pequeno, São Paulo/SP | Falta CEP e complemento. |
| Horário | Meio período (manhã 8h às 12h ou tarde 13h às 17h); integral a combinar | O "7h às 19h" antigo foi removido. |
| Instagram | @o_pequenogalileu | |
| Idades das etapas | "A partir de 4 meses", "1 a 3 anos", "3 a 5 anos" | Continuam provisórias: o material não informa idades. |

## O que foi construído (fase 1 do planejamento)

- Limpeza: rascunhos fora da home, bloco interno fora da proposta, convites no contato.
- Dados com confirmação e interruptor de lançamento (acima).
- **WhatsApp pronto e desligado:** botão flutuante, convite final e `/agendar-visita` usam um link com mensagem que cita a página de origem ("Vi a página do Berçário…"). Enquanto desligado, a prévia é idêntica à anterior.
- Dados estruturados (`Preschool` e trilha de navegação) que só emitem campos confirmados; favicon e ícones; metadados de compartilhamento com imagem JPG de 1200 × 630.
- Componentes novos, ainda não usados nas páginas: faixa de confiança, cartão de etapa, grade de atividades, galeria de eventos. Para vê-los: `npm run dev` e abrir `/dev/componentes` (só existe em desenvolvimento).

## Imagens e marca

- **Fotos:** 7 imagens em `src/assets/escola/`. Falta confirmar autorização de uso, legendas e a identificação dos ambientes. Há fotos com crianças.
- **Componente `Photo`:** para usar uma foto nova, colocar o arquivo em `src/assets/escola/` e chamar o componente com o nome e o texto alternativo.
- **Logo:** o texto curvo é cinza-escuro sobre fundo transparente, e some em fundo escuro. No rodapé o logo fica num selo branco. O plano prevê a versão oficial com as letras em preto.
- **Imagens mock sem uso:** `public/images/mocks/home-mock-1..4.jpg` continuam no projeto (ver M-07).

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
npm run dev      # abre em http://localhost:4321 ; guia de componentes em /dev/componentes
npm run build    # gera a pasta dist/
npm run check    # confere tipos
```

Use Node.js 22, a mesma versão do workflow de publicação.

## Pacote para a Área de Trabalho

`gerar-pacote.sh`, nesta pasta, monta um `.zip` com a central do projeto e uma cópia do código desta versão em `1-versao-atual/codigo-do-site/`. Detalhes no [LEIA-ME](../LEIA-ME.md).
