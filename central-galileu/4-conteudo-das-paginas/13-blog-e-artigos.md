# Blog e artigos — `/blog` e `/blog/[slug]`

| | |
| --- | --- |
| Arquivo no código | [`src/pages/blog/index.astro`](../../src/pages/blog/index.astro), [`src/pages/blog/[slug].astro`](../../src/pages/blog/[slug].astro); lista e metadados em [`src/data/site.ts`](../../src/data/site.ts), chave `posts` |
| Lote | 3 — editorial |
| Risco editorial | **Alto** nos artigos de alimentação infantil e de segurança; moderado no de adaptação |
| Quem aprova | Coordenação e, por assunto, nutricionista/pediatra, direção e responsável técnico de segurança |
| Estado | Aguardando decisão editorial |

## O que está no site hoje

- Os três artigos têm `status: 'draft'` e `published: ''`. Páginas com `noindex`, fora do RSS e do sitemap. O índice do blog também é `noindex`.
- Cada artigo tem duas ou três seções curtas que são **roteiros de perguntas para a visita**, não artigos finais. Os de alimentação e segurança dizem explicitamente que dependem de revisão ou verificação.
- Os três aparecem na home como "Rascunho editorial" (ver [M-01](../2-modificacoes/REGISTRO-DE-MODIFICACOES.md)).

## Decisão por artigo

| Artigo | Pergunta central | O que já pode ser desenvolvido | O que depende de revisão | Decisão |
| --- | --- | --- | --- | --- |
| `adaptacao-escolar-como-acolher-os-primeiros-dias` | Como família e escola conversam sobre os primeiros dias? | Perguntas para a visita, sinais cotidianos a relatar à equipe | Processo específico da escola (ficha 10); qualquer afirmação psicológica ou clínica | `[CONFIRMAR]` aprovar, revisar ou retirar |
| `introducao-alimentar-com-respeito` | Como perguntar à escola sobre refeições e comunicação? | Papéis de família e escola, perguntas sobre cardápio e restrições | Operação real e **toda** orientação de saúde ou nutrição, por nutricionista ou pediatra | `[CONFIRMAR]` |
| `seguranca-na-educacao-infantil` | O que observar e perguntar numa visita? | Perguntas sobre entrada, saída, supervisão, comunicação e ambientes | Procedimentos, conformidade e qualquer garantia, pela direção e responsável técnico | `[CONFIRMAR]` |

## Ficha de cada artigo (preencher antes de publicar)

| Campo | Adaptação | Alimentação | Segurança |
| --- | --- | --- | --- |
| Autor (nome e função) | `[CONFIRMAR]` | `[CONFIRMAR]` | `[CONFIRMAR]` |
| Revisor (nome, função, qualificação) | `[CONFIRMAR]` | `[CONFIRMAR]` | `[CONFIRMAR]` |
| Assunto revisado | `[CONFIRMAR]` | `[CONFIRMAR]` | `[CONFIRMAR]` |
| Fontes consultadas (oficiais e atuais) | `[CONFIRMAR]` | `[CONFIRMAR]` | `[CONFIRMAR]` |
| Data real de publicação | `[CONFIRMAR]` | `[CONFIRMAR]` | `[CONFIRMAR]` |
| Data da revisão | `[CONFIRMAR]` | `[CONFIRMAR]` | `[CONFIRMAR]` |

## Regras de publicação

Um artigo só vira `published` e perde o `noindex` quando cumpre a **porta de publicação** do [protocolo de conteúdo sensível](../../docs/conteudo-sensivel-ymyl.md): fato confirmado → fonte guardada → revisão do responsável competente → data e autoria registradas → link contextual conferido.

Se a revisão não chegar, o artigo continua rascunho fora da navegação pública, ou sai. **Não criar artigos novos para preencher calendário.** O primeiro artigo novo sugerido é "Como escolher uma escola infantil: perguntas para fazer na visita", e só se a escola trouxer respostas e imagens próprias.

Para o código, publicar um artigo envolve: trocar `status` para `'published'`, informar a data real em `published`, retirar o `noindex` da página, reincluir o artigo na home e conferir que entrou no RSS e no sitemap.

## Proposta editorial

- **H1 do blog:** Conteúdo para famílias. **Título SEO:** Conteúdo para famílias | O Pequeno Galileu.
- **Descrição:** Leituras sobre adaptação, cotidiano e perguntas úteis para escolher uma escola de educação infantil.
- **Ligações:** adaptação → rotina, berçário, maternal, visita · alimentação → rotina, berçário, contato · segurança → estrutura, rotina, visita.
- **Texto de partida:** [textos-base, artigos](../../docs/textos-base-site.md).

## Não escrever

- Idade, textura, alergia, risco de engasgo, suplementação ou tratamento sem revisão técnica e fonte atual.
- "Segurança 100%", "risco zero" ou conformidade sem documento.
- Prazo universal de adaptação ou afirmação clínica sobre ansiedade ou trauma.
- Data de publicação atualizada só para simular novidade.

## Registro

| Item | Situação |
| --- | --- |
| Documentos recebidos | — |
| Rascunho gerado em | — |
| Aprovado por / data | — |
| Implementado em (commit) | — |
