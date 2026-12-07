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

> **Decisão de 07/12/2026:** Gabriel escolheu o WhatsApp **(11) 95737-3127**, das páginas 6 e 8 da Apresentação 2027. A [bio do Instagram](https://www.instagram.com/o_pequenogalileu/), o [post de 26/11](https://www.instagram.com/o_pequenogalileu/p/DgNscmCvEF8/), a capa e o flyer mostram **(11) 95735-3127**, que não será usado no site. O telefone fixo **(11) 3719-1646** bate com a bio e a fachada (`IMG_9782` e `IMG_9783`). Telefone e WhatsApp são exibidos independentemente; o e-mail continua oculto.

> **Google Maps, conferido em 07/12/2026:** o [perfil enviado por Gabriel](https://www.google.com/maps?cid=2135161781780163902), “ESC.PART. O PEQUENO GALILEU” (instituição educacional), bate com o endereço e o telefone fixo do site. O link de Contato e os dados estruturados usam essa ficha. Gabriel aprovou publicar o CEP **05379-180** no endereço e no schema. O horário do perfil continua fora até confirmação da escola. A ficha não mostra WhatsApp de atendimento nem e-mail e aponta para `www.opequenogalileu.com/site/index-aw.php`, endereço que não resolveu no DNS na conferência.

## O que está no site hoje

- Endereço **Rua Miguel Sevílio, 175 — Rio Pequeno, São Paulo/SP, CEP 05379-180**, com o link “Ver no Google Maps” para o perfil da escola.
- Cartão "Atendimento": "Horários de atendimento e períodos escolares a confirmar".
- Cartão "Canais": "Telefone, WhatsApp e e-mail serão divulgados após confirmação".
- Nota: "As informações operacionais e o formulário de visita ainda estão em revisão."
- Nenhum link para solicitar visita ou conhecer matrículas (ver [M-03](../2-modificacoes/REGISTRO-DE-MODIFICACOES.md)).
- Em `site.ts`, telefone e WhatsApp são fictícios, e `contactReady` está `false`. Com o valor `true`, o rodapé exibe telefone e e-mail, o botão flutuante de WhatsApp aparece em todas as páginas e o convite final passa a abrir o WhatsApp.

## O que falta para o texto final

- Complemento e referência de chegada.
- Conferir link de rota no Waze, se for incluído.
- Teste de recebimento dos contatos pela escola e confirmação do e-mail público.
- Distinguir horário de atendimento da secretaria e horário escolar.
- Confirmar com a escola os períodos provisórios de `site.openingHours` antes do lançamento. O horário exibido pelo Google diverge do antigo registro de 7h às 19h e não confirma os períodos escolares.
- Alinhar o número divulgado no Instagram ao escolhido para o site.
- Chamada para solicitar visita e conhecer matrículas.
- Só exibir o e-mail quando for confirmado em `src/data/contact-email.json`.

## Respostas aprovadas

`[EXTRAÍDO]` = veio de documento da escola e falta o ok do responsável. `[CONFIRMAR]` = sem fonte.

| Informação | Resposta aprovada | Fonte (documento) | Aprovada por / data |
| --- | --- | --- | --- |
| Nome institucional exato e nome de uso público | `[EXTRAÍDO]` "Escola de Educação Infantil O Pequeno Galileu" (logo e capa); a placa da fachada diz "E.E.I. O Pequeno Galileu". Nome de uso: "O Pequeno Galileu". Falta a razão social, se for exibida. | Apresentação 2027, capa e p.2 | |
| Endereço completo, CEP e complemento | `[EXTRAÍDO]` Rua Miguel Sevílio, 175, Rio Pequeno, São Paulo/SP (a capa grafa "Servilio", sem acento; vale a grafia das páginas 6 e 8 e do flyer). CEP 05379-180: publicação aprovada por Gabriel. Complemento: `[CONFIRMAR]` | Apresentação 2027, p.6, p.8; flyer; Perfil da Empresa no Google | |
| Referência de chegada (ponto conhecido, estacionamento, transporte) | `[CONFIRMAR]` | | |
| Telefone | (11) 3719-1646 | Apresentação 2027, flyer, Instagram oficial e fachada | Conferido em 07/12/2026 |
| WhatsApp oficial e horário de resposta | (11) 95737-3127 para o site. Instagram, capa e flyer divulgam (11) 95735-3127. Horário de resposta: `[CONFIRMAR]` | Apresentação 2027, p.6 e p.8 | Gabriel, 07/12/2026 |
| E-mail público | `[EXTRAÍDO]` secretariagalileu@colegiojjr.com.br, no domínio do Colégio JJR. O site traz contato@opequenogalileu.com.br, não confirmado. Confirmar qual é o e-mail público e a relação com o JJR. | Apresentação 2027, p.6 | |
| Horário de atendimento ao público | `[CONFIRMAR]` | | |
| Horário de funcionamento da escola | `[EXTRAÍDO]` Meio período: manhã 08:00 às 12:00, tarde 13:00 às 17:00. Integral: à combinar. A tabela de valores cita integral de até 10 e de até 12 horas. O horário provisório do site (7h às 19h) não aparece no material. | Apresentação 2027, p.6 e p.7 | |
| Instagram oficial | [@o_pequenogalileu](https://www.instagram.com/o_pequenogalileu/) | Apresentação 2027, p.8; link enviado por Gabriel | Gabriel, 07/12/2026 |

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
