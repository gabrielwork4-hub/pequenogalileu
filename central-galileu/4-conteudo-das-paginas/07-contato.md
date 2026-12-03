# Contato — `/contato`

| | |
| --- | --- |
| Arquivo no código | [`src/pages/contato.astro`](../../src/pages/contato.astro); dados em [`src/data/site.ts`](../../src/data/site.ts) |
| Lote | 1 — percurso de visita |
| Risco editorial | Baixo, mas um número errado leva a família a lugar nenhum |
| Quem aprova | Direção e secretaria |
| Estado | Texto gerado (parcial) |

**Esta é a ficha de origem** do endereço, telefone, WhatsApp, e-mail e horários. As demais páginas repetem o que for decidido aqui.

> **Atualização de 03/12/2026:** o texto atual desta página foi gerado na linha do informativo da escola (commit `afa1e52`, hoje na `main`). A seção "O que está no site hoje" abaixo descreve a versão anterior.

## O que está no site hoje

- Endereço **Rua Miguel Sevílio, 175 — Rio Pequeno, São Paulo/SP**, observado em perfis públicos, com link "Abrir rota no mapa" (busca no Google Maps).
- Cartão "Atendimento": "Horários de atendimento e períodos escolares a confirmar".
- Cartão "Canais": "Telefone, WhatsApp e e-mail serão divulgados após confirmação".
- Nota: "As informações operacionais e o formulário de visita ainda estão em revisão."
- Nenhum link para solicitar visita ou conhecer matrículas (ver [M-03](../2-modificacoes/REGISTRO-DE-MODIFICACOES.md)).
- Em `site.ts`, telefone e WhatsApp são fictícios, e `contactReady` está `false`. Com o valor `true`, o rodapé exibe telefone e e-mail, o botão flutuante de WhatsApp aparece em todas as páginas e o convite final passa a abrir o WhatsApp.

## O que falta para o texto final

- Endereço completo com CEP, complemento e referência de chegada.
- Links de mapa e rota (Google Maps e Waze) conferidos pela escola.
- Telefone, WhatsApp oficial e e-mail validados, **testados** pela escola.
- Distinguir horário de atendimento da secretaria e horário escolar.
- Perfil oficial de Instagram (o material traz @o_pequenogalileu; falta a confirmação).
- Remover ou confirmar o horário provisório de `site.openingHours` ("segunda a sexta, das 7h às 19h"): hoje só aparece quando `preview` for desligado, e nenhum material da escola o confirma.
- Resolver o conflito do WhatsApp e o e-mail antes de ligar `contactReady`.
- Chamada para solicitar visita e conhecer matrículas.
- Depois de confirmar os dados: atualizar `site.ts`, ligar `contactReady` e conferir rodapé, botão de WhatsApp, convite final e dados estruturados da home de uma só vez.

## Respostas aprovadas

`[EXTRAÍDO]` = veio de documento da escola e falta o ok do responsável. `[CONFIRMAR]` = sem fonte.

| Informação | Resposta aprovada | Fonte (documento) | Aprovada por / data |
| --- | --- | --- | --- |
| Nome institucional exato e nome de uso público | `[EXTRAÍDO]` "Escola de Educação Infantil O Pequeno Galileu" (logo e capa); a placa da fachada diz "E.E.I. O Pequeno Galileu". Nome de uso: "O Pequeno Galileu". Falta a razão social, se for exibida. | Apresentação 2027, capa e p.2 | |
| Endereço completo, CEP e complemento | `[EXTRAÍDO]` Rua Miguel Sevílio, 175, Rio Pequeno, São Paulo/SP (a capa grafa "Servilio", sem acento; vale a grafia das páginas 6 e 8 e do flyer). CEP e complemento: `[CONFIRMAR]` | Apresentação 2027, p.6, p.8; flyer | |
| Referência de chegada (ponto conhecido, estacionamento, transporte) | `[CONFIRMAR]` | | |
| Telefone | `[EXTRAÍDO]` (11) 3719-1646, igual na capa, páginas 6 e 8, na placa da fachada e no flyer. | Apresentação 2027, capa, p.2, p.6, p.8; flyer | |
| WhatsApp oficial e horário de resposta | **CONFLITO.** (11) 95735-3127 na capa e no flyer; (11) 95737-3127 nas páginas 6 e 8. Não ligar `contactReady` antes de a escola dizer qual é o certo. Horário de resposta: `[CONFIRMAR]` | Apresentação 2027, capa, p.6, p.8; flyer | |
| E-mail público | `[EXTRAÍDO]` secretariagalileu@colegiojjr.com.br, no domínio do Colégio JJR. O site traz contato@opequenogalileu.com.br, não confirmado. Confirmar qual é o e-mail público e a relação com o JJR. | Apresentação 2027, p.6 | |
| Horário de atendimento ao público | `[CONFIRMAR]` | | |
| Horário de funcionamento da escola | `[EXTRAÍDO]` Meio período: manhã 08:00 às 12:00, tarde 13:00 às 17:00. Integral: à combinar. A tabela de valores cita integral de até 10 e de até 12 horas. O horário provisório do site (7h às 19h) não aparece no material. | Apresentação 2027, p.6 e p.7 | |
| Instagram oficial e outros canais | `[EXTRAÍDO]` @o_pequenogalileu | Apresentação 2027, p.8 | |

## Proposta editorial

- **H1:** Contato e localização. **Título SEO:** Contato e localização | O Pequeno Galileu.
- **Descrição:** Encontre O Pequeno Galileu no Rio Pequeno, São Paulo, e fale com a equipe pelos canais oficiais.
- **Ordem:** endereço → rota → canais → horários de atendimento → visita.

## Não escrever

- Telefone, e-mail ou horário copiados de snippet do Google ou de perfil público sem confirmação da escola.
- Referência de acesso (estacionamento, ponto de ônibus) não verificada.
- Informação de acessibilidade não conferida.

## Registro

| Item | Situação |
| --- | --- |
| Documentos recebidos | Apresentação 2027 (PDF) e flyer de rematrícula 2027, em 02/12/2026; ver [registro de recebimento](../3-documentos-da-escola/RECEBIDOS.md) |
| Rascunho gerado em | 03/12/2026, no código, na linha do informativo (`afa1e52`) |
| Aprovado por / data | — |
| Implementado em (commit) | `afa1e52`; na `main` e na prévia publicada desde 03/12/2026 (`noindex`) |
