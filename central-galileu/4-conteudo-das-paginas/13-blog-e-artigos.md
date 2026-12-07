# Blog e artigos — `/blog` e `/blog/[slug]`

| | |
| --- | --- |
| Arquivo no código | [`src/pages/blog/index.astro`](../../src/pages/blog/index.astro), [`src/pages/blog/[slug].astro`](../../src/pages/blog/[slug].astro); conteúdo e metadados em [`src/data/blog.ts`](../../src/data/blog.ts), chave `posts` |
| Lote | 3 — editorial |
| Risco editorial | Revisão especializada para alimentação, marcos do desenvolvimento e segurança; revisão pedagógica para as demais pautas |
| Quem aprova | Coordenação e, por assunto, nutricionista/pediatra, direção e responsável técnico de segurança |
| Estado | Aguardando decisão editorial |

## O que está no site hoje

- Os cinco artigos da onda 1 e o roteiro anterior de segurança têm `status: 'draft'` e `published: ''`. As páginas e as notas de revisão só aparecem na prévia; estão com `noindex`, fora da home, do RSS e do sitemap. O índice do blog também é `noindex` enquanto não houver artigo publicado.
- Os links dos pilares e da FAQ aparecem somente depois da publicação. A prévia permite percorrer links entre rascunhos já escritos, sem criar links para pautas futuras que ainda não têm página.

## Decisão por artigo

| Artigo | Pergunta central | O que já pode ser desenvolvido | O que depende de revisão | Decisão |
| --- | --- | --- | --- | --- |
| `desfralde-na-educacao-infantil` | Quais sinais observar e o que combinar com a escola? | Sinais sem prazo universal; diálogo entre família e equipe | Coordenação: acompanhamento, materiais e comunicação | `[CONFIRMAR]` |
| `adaptacao-escolar-como-acolher-os-primeiros-dias` | Como família e escola conversam sobre os primeiros dias? | Perguntas para a visita, sinais cotidianos a relatar à equipe | Processo específico da escola (ficha 10); qualquer afirmação psicológica ou clínica | `[CONFIRMAR]` aprovar, revisar ou retirar |
| `alimentacao-saudavel-na-educacao-infantil` | Como perguntar à escola sobre refeições e comunicação? | Papéis de família e escola, perguntas sobre cardápio e restrições | Nutricionista: revisão obrigatória; direção: confirmar a operação real | `[CONFIRMAR]` |
| `marcos-do-desenvolvimento-infantil` | O que observar no desenvolvimento de 0 a 5 anos? | Exemplos cotidianos sem criar prazos, diagnósticos ou regras de ingresso | Coordenação: revisão obrigatória; saúde se forem incluídas interpretações clínicas | `[CONFIRMAR]` |
| `brincar-na-educacao-infantil` | Como a criança aprende brincando? | Exemplos de brincadeira, exploração e convivência | Coordenação: exemplos reais por etapa e relação com Território, metodologias ativas e Sistema Positivo | `[CONFIRMAR]` |
| `seguranca-na-educacao-infantil` | O que observar e perguntar numa visita? | Perguntas sobre entrada, saída, supervisão, comunicação e ambientes | Procedimentos, conformidade e qualquer garantia, pela direção e responsável técnico | `[CONFIRMAR]` |

## Ficha de cada artigo (preencher antes de publicar)

Registrar autor (nome e função), revisor (nome, função e qualificação), assunto revisado, fontes oficiais consultadas, data da revisão e data real de publicação.

## Regras de publicação

Um artigo só vira `published` e perde o `noindex` quando cumpre a **porta de publicação** do [protocolo de conteúdo sensível](../../docs/conteudo-sensivel-ymyl.md): fato confirmado → fonte guardada → revisão do responsável competente → data e autoria registradas → link contextual conferido.

Se a revisão não chegar, o artigo continua rascunho fora da navegação pública, ou sai. **Não criar artigos novos para preencher calendário.** O checklist “Como escolher uma escola infantil” continua para a onda 2, condicionado a respostas e imagens próprias da escola.

Para publicar um artigo, preencher autoria, revisão e datas reais em `src/data/blog.ts` e trocar `status` para `'published'` somente após a aprovação. Conferir os links do pilar e da FAQ, a presença no RSS e, fora da prévia, a indexação e o sitemap.

## Proposta editorial

- **H1 do blog:** Conteúdo para famílias. **Título SEO:** Conteúdo para famílias | O Pequeno Galileu.
- **Descrição:** Leituras sobre acolhimento, desenvolvimento, aprendizagem e escolha de uma escola infantil.
- **Ligações:** rotina → desfralde, adaptação e alimentação; etapas → marcos do desenvolvimento; proposta pedagógica → brincar. Os artigos devolvem links para os pilares e as etapas pertinentes.
- **Direcionamento de escrita:** [briefings por pauta e matriz de links](14-briefings-blog.md).
- **Textos atuais:** [dados do blog](../../src/data/blog.ts). [Textos-base anteriores](../../docs/textos-base-site.md).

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
