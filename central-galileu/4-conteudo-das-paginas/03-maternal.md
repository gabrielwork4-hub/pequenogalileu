# Maternal — `/maternal`

| | |
| --- | --- |
| Arquivo no código | [`src/pages/[program].astro`](../../src/pages/[program].astro), template compartilhado; texto em [`src/data/site.ts`](../../src/data/site.ts), chave `programs.maternal` |
| Lote | 1 — percurso de visita |
| Risco editorial | Moderado. Desfralde e descanso pedem a prática real validada. |
| Quem aprova | Coordenação |
| Estado | Texto gerado (aguarda aprovação) |

> **Atualização de 03/12/2026:** o texto atual desta página foi gerado na linha do informativo da escola (commit `afa1e52`, hoje na `main`). A seção "O que está no site hoje" abaixo descreve a versão anterior.

## O que está no site hoje

- H1 "Escola maternal no Rio Pequeno" (o termo "escola" evita a ambiguidade com "maternidade" nas buscas) e idade "1 a 3 anos · Informação provisória".
- Abertura descreve a fase, sem grupos reais.
- "O cotidiano da etapa": diz que os procedimentos específicos "serão detalhados após a confirmação da coordenação".
- "Brincadeiras e descobertas": diz que um projeto real "será incluído".
- Três perguntas para a visita (organização dos grupos, desfralde, experiências e espaços).

## O que falta para o texto final

- Nomes e idades dos grupos do maternal.
- Uma sequência real do cotidiano.
- Linguagem, movimento, convivência e autonomia descritos por exemplos locais.
- Transição, desfralde e descanso conforme a orientação própria da escola.
- Comunicação com os responsáveis e como acompanham o desenvolvimento.
- Períodos e atividades realmente oferecidos, separando o que está incluído do que não está.
- Espaços e materiais usados pelo grupo (fotos reais, depois da autorização).
- FAQ da etapa.
- **Decisão de estrutura:** o site tem uma página `/maternal`, mas a escola tem duas etapas (Mini Maternal e Maternal I e II). Uma página com duas seções evita páginas rasas; uma página para cada exige conteúdo próprio de cada uma. Decidir depois de confirmar a lista de turmas.

Mesma nota de implementação da [ficha do berçário](02-bercario.md): o template precisa de blocos próprios por etapa.

## Respostas aprovadas

`[EXTRAÍDO]` = veio de documento da escola e falta o ok do responsável. `[CONFIRMAR]` = sem fonte.

| Informação | Resposta aprovada | Fonte (documento) | Aprovada por / data |
| --- | --- | --- | --- |
| Nomes e idades das turmas | `[EXTRAÍDO]` Nomes: "Mini Maternal" e "Maternal I e II". A capa lista "Mini Maternal I e II" e "Jardim I e II" e omite o Maternal I e II; a página 4 descreve "Mini Maternal" (sem I e II) e "Maternal I e II". Idades: `[CONFIRMAR]` (o material não as informa). | Apresentação 2027, capa e p.4 | |
| Critério de organização e mudança de grupo | `[CONFIRMAR]` | | |
| Como a escola orienta o desfralde e o que é combinado com cada família | `[CONFIRMAR]` | | |
| Como são descanso, higiene e refeições | `[CONFIRMAR]` | | |
| Como a família acompanha o desenvolvimento | `[CONFIRMAR]` | | |
| Períodos e atividades incluídas | `[EXTRAÍDO]` Períodos: meio período (08:00 às 12:00 ou 13:00 às 17:00) e integral à combinar. Material citado para "Maternal ao Jardim II": Positivo, PES English e Escola da Inteligência. Atividades: ballet, musicalização, judô, culinária e devocional. Falta dizer o que está incluído na mensalidade e para quais turmas. | Apresentação 2027, p.5, p.6 e p.7 | |
| Exemplo real de experiência ou projeto do maternal | `[CONFIRMAR]` | | |
| Texto da escola: Mini Maternal | `[EXTRAÍDO]` "Na fase do Mini Maternal, a curiosidade floresce! Estimulamos o desenvolvimento motor e cognitivo por meio de brincadeiras interativas, promovendo a socialização e a independência em um ambiente alegre e adaptado às necessidades dessa faixa etária." | Apresentação 2027, p.4 | |
| Texto da escola: Maternal I e II | `[EXTRAÍDO]` "No Maternal, a aprendizagem ganha vida! Com abordagens pedagógicas criativas, nossas crianças começam a desbravar o universo das letras e números, desenvolvendo habilidades fundamentais para uma jornada educacional sólida." | Apresentação 2027, p.4 | |

## Proposta editorial

- **H1:** Escola maternal no Rio Pequeno. **Título SEO:** Maternal no Rio Pequeno | O Pequeno Galileu.
- **Descrição:** Saiba como a escola organiza o maternal, as experiências das crianças e a conversa com as famílias antes da matrícula.
- **Ordem:** grupos → brincar e linguagem → cotidiano e cuidados → ambientes → acompanhamento → visita.
- **Links obrigatórios:** rotina e cuidados, proposta, estrutura, matrículas, agendar visita.
- **Texto de partida:** [textos-base, Maternal](../../docs/textos-base-site.md).

## Não escrever

- Idade de desfralde ou método como regra geral.
- Abordagem pedagógica nomeada (Montessori, Reggio Emilia, bilíngue) por semelhança com referências.
- Atividade ou espaço que a escola não confirmou.
- "Desbravar o universo das letras e números" como promessa de alfabetização: é a redação da escola para o Maternal; levar à coordenação antes de usar como está.

## Registro

| Item | Situação |
| --- | --- |
| Documentos recebidos | Apresentação 2027 (PDF) e flyer de rematrícula 2027, em 02/12/2026; ver [registro de recebimento](../3-documentos-da-escola/RECEBIDOS.md) |
| Rascunho gerado em | 03/12/2026, no código, na linha do informativo (`afa1e52`) |
| Aprovado por / data | — |
| Implementado em (commit) | `afa1e52`; na `main` e na prévia publicada desde 03/12/2026 (`noindex`) |
