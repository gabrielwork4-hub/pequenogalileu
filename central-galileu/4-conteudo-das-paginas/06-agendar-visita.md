# Agendar visita — `/agendar-visita`

| | |
| --- | --- |
| Arquivo no código | [`src/pages/agendar-visita.astro`](../../src/pages/agendar-visita.astro) |
| Lote | 1 — percurso de visita |
| Risco editorial | **Alto** no trecho de coleta de dados de famílias e crianças |
| Quem aprova | Responsável pelo site e por privacidade; secretaria para o fluxo de resposta |
| Estado | Fatos extraídos (parcial) |

## O que está no site hoje

- Texto explica o valor da visita e que o pedido "só se torna um agendamento depois que a escola confirma data e horário".
- Formulário com nome do responsável, telefone, e-mail opcional, etapa de interesse e mensagem opcional.
- O botão está **desativado** ("Envio disponível após validação do canal") e a página diz: "Este formulário é uma prévia visual e não transmite dados."
- Link para Contato e para a política de privacidade.
- Este é o destino de quase todos os botões "Solicitar uma visita" do site. Enquanto ele não funcionar, a conversão não existe.

## O que falta para o texto final

- Decidir o **canal e o destinatário** dos pedidos (quem recebe, com que ferramenta) e o **prazo real de resposta**.
- Texto do que a família verá na visita, com quem conversará e, se a escola quiser informar, a duração.
- Estados de envio: sucesso, erro e confirmação com o próximo passo.
- Aviso de privacidade correspondente ao fluxo real (ver [ficha 14](14-privacidade-e-termos.md)).
- Alternativa por telefone ou WhatsApp, depois que os números forem confirmados.
- Orientação de chegada.

**Decisão técnica em aberto.** O site é estático e publicado no GitHub Pages: não há servidor para receber o formulário. Enviar dados exige um serviço externo de formulário ou uma função hospedada à parte, ou simplesmente um link para o WhatsApp ou e-mail da escola. A escolha muda quem trata os dados, o que a política de privacidade precisa dizer e o que a escola precisa contratar. Ela deve ser tomada **antes** de implementar o envio. O trabalho de interface pode avançar antes (ver [M-04](../2-modificacoes/REGISTRO-DE-MODIFICACOES.md)).

## Respostas aprovadas

`[EXTRAÍDO]` = veio de documento da escola e falta o ok do responsável. `[CONFIRMAR]` = sem fonte.

| Informação | Resposta aprovada | Fonte (documento) | Aprovada por / data |
| --- | --- | --- | --- |
| Quem recebe os pedidos e por qual canal | `[CONFIRMAR]` | | |
| Prazo real de resposta | `[CONFIRMAR]` | | |
| Como a visita acontece (com quem, onde, duração) | `[CONFIRMAR]` | | |
| Ferramenta de formulário escolhida e quem tem acesso aos dados | `[CONFIRMAR]` | | |
| Por quanto tempo os pedidos são guardados | `[CONFIRMAR]` | | |
| Campos coletados no primeiro contato | `[CONFIRMAR]` | | |
| Canal alternativo (telefone, WhatsApp) | `[EXTRAÍDO]` Telefone (11) 3719-1646, igual em todo o material. O WhatsApp aparece com dois números diferentes: ver [ficha 07](07-contato.md). | Apresentação 2027, capa, p.6 e p.8; flyer | |

## Proposta editorial

- **H1:** Agende uma visita à escola. **Título SEO:** Agendar visita | O Pequeno Galileu.
- **Descrição:** Solicite uma conversa para conhecer os espaços, a proposta e a etapa indicada para sua família.
- **Ordem:** o que será conhecido → campos mínimos → privacidade → confirmação do pedido → alternativa por telefone ou WhatsApp.
- **Campos mínimos recomendados:** responsável, contato, etapa ou idade aproximada. E-mail e mensagem opcionais.

## Não escrever

- Pedir nome completo da criança, data exata de nascimento ou documentos no primeiro contato.
- Tratar o envio como visita **marcada** antes da confirmação da escola.
- Prazo de resposta que a equipe não vai cumprir.
- Aviso de privacidade genérico que descreva um fluxo que não existe.

## Registro

| Item | Situação |
| --- | --- |
| Documentos recebidos | Apresentação 2027 (PDF) e flyer de rematrícula 2027, em 02/12/2026; ver [registro de recebimento](../3-documentos-da-escola/RECEBIDOS.md) |
| Rascunho gerado em | — |
| Aprovado por / data | — |
| Implementado em (commit) | — |
