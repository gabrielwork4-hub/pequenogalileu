# Vida na escola — `/vida-na-escola`

| | |
| --- | --- |
| Arquivo no código | [`src/pages/vida-na-escola.astro`](../../src/pages/vida-na-escola.astro); textos em [`src/data/conteudo.ts`](../../src/data/conteudo.ts) |
| Lote | 3 — páginas novas |
| Risco editorial | Baixo a moderado. Foto de criança exige autorização; o texto de culinária não faz afirmação de saúde |
| Quem aprova | Direção e coordenação |
| Estado | Texto gerado (aguarda aprovação) |

Página nova, que reúne o que o informativo traz em "Acontece no Galileu" e em "Diferenciais" (página 5 do material). Segue a decisão de ter uma página só, em vez de duas, porque cada item tem uma frase de conteúdo.

## O que está no site

- **Território de Aprendizagem**, com a frase da escola.
- **Eventos ao longo do ano:** Expo Galileu, Mostra Cultural e Ação Global, Copinha Galileu, Semana das Crianças e Festa da Família.
- **Atividades e diferenciais:** PES English, Escola da Inteligência, Devocional, ballet, musicalização, judô e culinária. O site diz que turmas, horários e condições são informados pela secretaria, sem afirmar se cada atividade é incluída ou cobrada à parte.

## O que falta

- **Fotos de cada evento e de cada atividade**, com autorização de imagem. Hoje os eventos aparecem em cartões com ícone (sem foto de outro ambiente, que sugeriria algo que a escola não confirmou). Com as fotos, trocar a grade de eventos pelo componente `EventGallery` (ver `/dev/componentes`).
- Datas e periodicidade dos eventos.
- Para quais turmas vale cada atividade e se é incluída ou cobrada à parte.

## Respostas aprovadas

`[EXTRAÍDO]` = veio de documento da escola e falta o ok do responsável. `[CONFIRMAR]` = sem fonte.

| Informação | Resposta aprovada | Fonte (documento) | Aprovada por / data |
| --- | --- | --- | --- |
| Descrição de cada evento | `[EXTRAÍDO]` Textos da escola, com correções de digitação. A "Festa da Família" aparece no material também como "Festa das Cores"; o site usa o primeiro nome. | Apresentação 2027, p.5 | |
| Descrição de cada atividade | `[EXTRAÍDO]` Textos da escola. O de culinária omite a frase sobre "relação saudável com a alimentação", que é afirmação de saúde. | Apresentação 2027, p.5 | |
| Datas e periodicidade dos eventos | `[CONFIRMAR]` | | |
| Turmas de cada atividade; incluída ou à parte | `[CONFIRMAR]` | | |
| Fotos autorizadas de eventos e atividades | `[CONFIRMAR]` | | |

## Proposta editorial

- **H1:** A vida na escola. **Título SEO:** Vida na escola | O Pequeno Galileu.
- **Descrição:** Eventos, Território de Aprendizagem e atividades como inglês (PES English), musicalização, judô, ballet e culinária no Pequeno Galileu, no Rio Pequeno.

## Não escrever

- Que uma atividade "está incluída" ou "é cobrada à parte" sem a resposta da secretaria.
- Afirmação sobre alimentação ou saúde na descrição da culinária.
- Foto de criança sem autorização registrada.

## Registro

| Item | Situação |
| --- | --- |
| Documentos recebidos | Apresentação 2027 (PDF), p.5; ver [registro de recebimento](../3-documentos-da-escola/RECEBIDOS.md) |
| Rascunho gerado em | 03/12/2026, no código (`afa1e52`) |
| Aprovado por / data | — |
| Implementado em (commit) | `afa1e52`; na `main` e na prévia publicada desde 03/12/2026 (`noindex`) |
