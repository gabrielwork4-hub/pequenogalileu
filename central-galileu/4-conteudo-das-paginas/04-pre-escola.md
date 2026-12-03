# Pré-escola — `/pre-escola`

| | |
| --- | --- |
| Arquivo no código | [`src/pages/[program].astro`](../../src/pages/[program].astro), template compartilhado; texto em [`src/data/site.ts`](../../src/data/site.ts), chave `programs['pre-escola']` |
| Lote | 1 — percurso de visita |
| Risco editorial | Baixo a moderado. Sobe com promessa de alfabetização ou desempenho. |
| Quem aprova | Coordenação |
| Estado | Texto gerado (aguarda aprovação) |

> **Atualização de 03/12/2026:** o texto atual desta página foi gerado na linha do informativo da escola (commit `afa1e52`, hoje na `main`). A seção "O que está no site hoje" abaixo descreve a versão anterior.

## O que está no site hoje

- H1 "Pré-escola no Rio Pequeno" e idade "3 a 5 anos · Informação provisória".
- Abertura descreve a intenção, sem grupos reais.
- "O cotidiano da etapa": diz que o processo próprio "será confirmado no briefing".
- "Brincadeiras e descobertas": diz que um projeto real "será mostrado aqui".
- Três perguntas para a visita (grupos e idades, documentação das experiências, transição para o Ensino Fundamental).

## O que falta para o texto final

- Grupos, idades e eventuais nomes **Pré I / Pré II**, que foram dúvidas observadas no Google.
- Como os grupos são organizados e como a família obtém orientação para o ingresso.
- Um projeto real documentado: pequena narrativa com atividade, contexto e intencionalidade pedagógica.
- Como o desenvolvimento é acompanhado e documentado.
- A continuidade para o Ensino Fundamental: o que a escola efetivamente oferece de orientação.
- Períodos, ambientes e atividades da etapa; FAQ.
- **Decisão de nome:** a escola usa "Jardim I e II". Sugestão a decidir: manter a URL `/pre-escola` e o termo "pré-escola" no título, porque é como as famílias pesquisam, e apresentar os grupos pelo nome da escola.

Mesma nota de implementação da [ficha do berçário](02-bercario.md).

## Respostas aprovadas

`[EXTRAÍDO]` = veio de documento da escola e falta o ok do responsável. `[CONFIRMAR]` = sem fonte.

| Informação | Resposta aprovada | Fonte (documento) | Aprovada por / data |
| --- | --- | --- | --- |
| Nomes e idades dos grupos (ex.: Pré I, Pré II, se existirem) | `[EXTRAÍDO]` A escola chama a etapa de "Jardim I e II", não "Pré I e Pré II". Idades: `[CONFIRMAR]` (o material não as informa). | Apresentação 2027, capa e p.4 | |
| Critério de ingresso por idade (data de corte, se houver) | `[CONFIRMAR]` | | |
| Projeto real: contexto, atividade, papel da equipe, o que foi observado | `[CONFIRMAR]` | | |
| Como o desenvolvimento é registrado e compartilhado | `[CONFIRMAR]` | | |
| Como a escola conversa sobre a transição para o Ensino Fundamental | `[CONFIRMAR]` | | |
| Períodos e atividades oferecidas | `[EXTRAÍDO]` Períodos: meio período (08:00 às 12:00 ou 13:00 às 17:00) e integral à combinar. Material para "Maternal ao Jardim II": Positivo, PES English e Escola da Inteligência. Atividades: ballet, musicalização, judô, culinária e devocional. Falta dizer o que é incluído e para quais turmas. | Apresentação 2027, p.5, p.6 e p.7 | |
| Texto da escola sobre a etapa | `[EXTRAÍDO]` "No Jardim, cultivamos mentes brilhantes e corações vibrantes! Com uma abordagem pedagógica envolvente, promovemos o desenvolvimento integral. Estimulamos a curiosidade, a socialização e as habilidades acadêmicas, preparando-os para a próxima etapa educacional com confiança e entusiasmo." | Apresentação 2027, p.4 | |

## Proposta editorial

- **H1:** Pré-escola no Rio Pequeno. **Título SEO:** Pré-escola no Rio Pequeno | O Pequeno Galileu.
- **Descrição:** Conheça a pré-escola, os grupos, as experiências de brincar e aprender e a forma de acompanhar o desenvolvimento.
- **Ordem:** organização dos grupos → experiências e projetos reais → acompanhamento → espaços → ingresso e visita.
- **Links obrigatórios:** proposta, rotina, estrutura, matrículas, agendar visita.
- **Texto de partida:** [textos-base, Pré-escola](../../docs/textos-base-site.md).

## Não escrever

- Alfabetização precoce, "preparo para o Fundamental" garantido ou qualquer resultado futuro.
- Regras de ingresso e idade de corte sem conferência da secretaria.
- Nomes de grupos copiados de concorrentes.
- "Pré I" e "Pré II" como nomes dos grupos: a escola usa Jardim I e II.

## Registro

| Item | Situação |
| --- | --- |
| Documentos recebidos | Apresentação 2027 (PDF) e flyer de rematrícula 2027, em 02/12/2026; ver [registro de recebimento](../3-documentos-da-escola/RECEBIDOS.md) |
| Rascunho gerado em | 03/12/2026, no código, na linha do informativo (`afa1e52`) |
| Aprovado por / data | — |
| Implementado em (commit) | `afa1e52`; na `main` e na prévia publicada desde 03/12/2026 (`noindex`) |
