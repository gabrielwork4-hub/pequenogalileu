# Painel das páginas

Visão única do que falta em cada página. Atualize a coluna **Estado** sempre que uma ficha avançar.

**Estados:** `Aguardando documentos` → `Fatos extraídos` → `Texto gerado` (aguarda aprovação) → `Aprovado` → `No site`.
**Marcas nas fichas:** `[EXTRAÍDO]` veio de documento da escola e falta o ok do responsável; `[CONFIRMAR]` não tem fonte.

**Posição em 03/12/2026:** o site passou a seguir a linha do informativo da escola (Apresentação 2027). Os textos das páginas abaixo marcadas como `Texto gerado` estão **na `main` e na prévia publicada** (com `noindex`), mas **ainda sem aprovação da direção**. **Valores não serão publicados** (decisão de 03/12/2026). Contradições e pendências do material estão em [Conferências com a escola](../3-documentos-da-escola/CONFERENCIAS-COM-A-ESCOLA.md).

## Páginas

| # | Página | Lote | Estado | O que ainda bloqueia | Risco editorial | Aprova |
| --- | --- | --- | --- | --- | --- | --- |
| [01](01-inicio.md) | Início `/` | 1 | Texto gerado (aguarda aprovação) | Aval da direção aos textos; foto principal autorizada; WhatsApp | Baixo a moderado | Direção |
| [02](02-bercario.md) | Berçário | 1 | Texto gerado (aguarda aprovação) | Idade de ingresso; adaptação e rotina do bebê (o site não diz nada sobre isso) | **Alto** (sono, alimentação, segurança) | Coordenação + responsável técnico |
| [03](03-maternal.md) | Maternal (Mini Maternal e Maternal I e II) | 1 | Texto gerado (aguarda aprovação) | Lista oficial de turmas; idades | Moderado | Coordenação |
| [04](04-pre-escola.md) | Pré-escola (Jardim I e II) | 1 | Texto gerado (aguarda aprovação) | Idades; confirmar que a pré-escola é o Jardim I e II | Baixo a moderado | Coordenação |
| [05](05-matriculas.md) | Matrículas | 1 | Texto gerado (aguarda aprovação) | Passos reais da matrícula; situação de vagas | Moderado | Secretaria/direção |
| [06](06-agendar-visita.md) | Agendar visita | 1 | Fatos extraídos (parcial) | Canal e WhatsApp; destinatário e prazo de resposta | **Alto** (dados de famílias) | Responsável pelo site/privacidade |
| [07](07-contato.md) | Contato | 1 | Texto gerado (parcial) | **WhatsApp com dois números**; CEP; horário de atendimento; e-mail público | Baixo | Direção/secretaria |
| [08](08-a-escola.md) | A escola | 2 | Texto gerado (aguarda aprovação) | Ano de fundação; equipe; autorização; relação com o Colégio JJR | Moderado | Direção |
| [09](09-proposta-pedagogica.md) | Proposta pedagógica | 2 | Texto gerado (aguarda aprovação) | Aval da coordenação; um exemplo real por etapa | Baixo a moderado | Coordenação |
| [10](10-rotina-e-cuidados.md) | Rotina e cuidados | 2 | Fatos extraídos (parcial) | Todos os procedimentos reais. O material não traz; a página saiu do menu principal e segue no rodapé | **Alto** (saúde, alimentação, retirada) | Coordenação + responsável técnico |
| [11](11-estrutura-e-espacos.md) | Estrutura e espaços | 2 | Quatro espaços confirmados; galeria existente mantida | Fotos da horta, do refeitório, do berçário e do ateliê de artes; inventário completo; legendas e autorização de imagem | Moderado | Direção |
| [12](12-duvidas-frequentes.md) | Perguntas frequentes | 2 | Texto gerado (aguarda aprovação) | Respostas sobre adaptação e rotina dependem das fichas 02 e 10 | Moderado | Secretaria/coordenação |
| [13](13-blog-e-artigos.md) | Blog e 3 artigos | 3 | Aguardando decisão editorial | Aprovar, revisar ou retirar; revisores por assunto | **Alto** (alimentação infantil, segurança) | Coordenação + profissionais competentes |
| [14](14-privacidade-e-termos.md) | Privacidade e termos | 4 | Aguardando definição do formulário | Fluxo real de dados | **Alto** (dados de crianças e famílias) | Privacidade/jurídico |
| [15](15-vida-na-escola.md) | Vida na escola (nova) | 3 | Texto gerado (aguarda aprovação) | Fotos autorizadas de eventos e atividades; datas dos eventos | Baixo a moderado | Direção e coordenação |

## Por onde continuar

1. **Aprovação da direção aos textos.** Os textos são os da própria escola, mas só passam a "Aprovado" com o ok registrado na ficha de cada página.
2. **Responder as [conferências](../3-documentos-da-escola/CONFERENCIAS-COM-A-ESCOLA.md) 1 a 6** (há uma [mensagem pronta para enviar à escola](../3-documentos-da-escola/MENSAGEM-PARA-A-ESCOLA.md)) (WhatsApp, lista de turmas, "até o Ensino Médio", e-mail e Colégio JJR, condição de 2027, horários). O site hoje usa a lista de turmas que une a capa e a página 4 do informativo.
3. **Idades de cada turma.** O site não mostra idade nenhuma até a escola confirmar.
4. **Fotos novas com autorização de imagem**, para trocar os cartões de ícone e a grade de eventos pelas fotos de cada etapa e evento.
5. **Rotina por etapa**: o material não traz, e é o maior vazio das páginas de berçário e de rotina.

## Regra de consistência

Telefone, endereço, horários e nomes das turmas aparecem em várias páginas. Cada fato é decidido **uma vez**, e as páginas leem da mesma fonte: `src/data/site.ts` (dados confirmados ou não) e `src/data/conteudo.ts` (textos do informativo). A ficha de origem de cada fato é:

| Fato | Ficha de origem |
| --- | --- |
| Endereço, telefone, WhatsApp, e-mail, horários | [07 Contato](07-contato.md) |
| Nomes e idades das turmas | [02](02-bercario.md), [03](03-maternal.md), [04](04-pre-escola.md) |
| Períodos, vagas e documentos | [05 Matrículas](05-matriculas.md) |
| Prazo e canal de resposta aos pedidos de visita | [06 Agendar visita](06-agendar-visita.md) |
| Procedimentos de rotina e cuidados | [10 Rotina](10-rotina-e-cuidados.md) |
