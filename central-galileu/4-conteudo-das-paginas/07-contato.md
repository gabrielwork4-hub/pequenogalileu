# Contato — `/contato`

| | |
| --- | --- |
| Arquivo no código | [`src/pages/contato.astro`](../../src/pages/contato.astro); dados em [`src/data/site.ts`](../../src/data/site.ts) |
| Lote | 1 — percurso de visita |
| Risco editorial | Baixo, mas um número errado leva a família a lugar nenhum |
| Quem aprova | Direção e secretaria |
| Estado | Aguardando documentos |

**Esta é a ficha de origem** do endereço, telefone, WhatsApp, e-mail e horários. As demais páginas repetem o que for decidido aqui.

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
- Perfil oficial de Instagram.
- Chamada para solicitar visita e conhecer matrículas.
- Depois de confirmar os dados: atualizar `site.ts`, ligar `contactReady` e conferir rodapé, botão de WhatsApp, convite final e dados estruturados da home de uma só vez.

## Respostas aprovadas

| Informação | Resposta aprovada | Fonte (documento) | Aprovada por / data |
| --- | --- | --- | --- |
| Nome institucional exato e nome de uso público | `[CONFIRMAR]` | | |
| Endereço completo, CEP e complemento | `[CONFIRMAR]` | | |
| Referência de chegada (ponto conhecido, estacionamento, transporte) | `[CONFIRMAR]` | | |
| Telefone | `[CONFIRMAR]` | | |
| WhatsApp oficial e horário de resposta | `[CONFIRMAR]` | | |
| E-mail público | `[CONFIRMAR]` | | |
| Horário de atendimento ao público | `[CONFIRMAR]` | | |
| Horário de funcionamento da escola | `[CONFIRMAR]` | | |
| Instagram oficial e outros canais | `[CONFIRMAR]` | | |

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
| Documentos recebidos | — |
| Rascunho gerado em | — |
| Aprovado por / data | — |
| Implementado em (commit) | — |
