# Berçário — `/bercario`

| | |
| --- | --- |
| Arquivo no código | [`src/pages/[program].astro`](../../src/pages/[program].astro), template compartilhado pelas três etapas; texto em [`src/data/site.ts`](../../src/data/site.ts), chave `programs.bercario` |
| Lote | 1 — percurso de visita |
| Risco editorial | **Alto** nos trechos de sono, alimentação, higiene e segurança de bebês |
| Quem aprova | Coordenação e responsável operacional competente; especialista quando houver orientação técnica |
| Estado | Texto gerado (aguarda aprovação) |

> **Atualização de 03/12/2026:** o texto atual desta página foi gerado na linha do informativo da escola (commit `afa1e52`, hoje na `main`). A seção "O que está no site hoje" abaixo descreve a versão anterior.

## O que está no site hoje

- H1 "Berçário no Rio Pequeno" e idade "A partir de 4 meses · Informação provisória".
- Texto de abertura com perguntas (como começa a adaptação, quem acompanha o bebê) **sem respostas**.
- "O cotidiano da etapa": diz que o processo "será confirmado com a coordenação no briefing da escola".
- "Brincadeiras e descobertas": diz que um registro real "será inserido aqui".
- Três perguntas para levar à visita, e o aviso de que "as imagens atuais são ilustrativas".

## O que falta para o texto final

- Idade de ingresso confirmada.
- Adaptação passo a passo e participação da família.
- Quem acompanha o bebê e como família e equipe compartilham o dia.
- Alimentação, descanso e higiene **conforme a operação real**, sem apresentar um exemplo como agenda rígida para todos.
- Descobertas: exemplos de estímulos, movimento, linguagem e interação observados na escola.
- Períodos e horários disponíveis, ligados a Matrículas e Rotina.
- Ambiente do berçário (fotos reais, depois da autorização).
- FAQ próprio: idade, alimentação, sono, itens de uso, adaptação e visita.

**Nota de implementação.** O template renderiza os mesmos blocos para as três etapas. Para acomodar períodos, equipe e comunicação e FAQ próprio, será preciso ampliar `programs` em `site.ts` e o template. A estrutura visual pode continuar; o conteúdo de cada etapa precisa divergir.

## Respostas aprovadas

`[EXTRAÍDO]` = veio de documento da escola e falta o ok do responsável. `[CONFIRMAR]` = sem fonte.

| Informação | Resposta aprovada | Fonte (documento) | Aprovada por / data |
| --- | --- | --- | --- |
| Idade mínima de ingresso e faixas do berçário | `[CONFIRMAR]` O material não informa a idade de nenhuma turma. | Apresentação 2027 | |
| Nome dos grupos e critério de mudança de grupo | `[EXTRAÍDO]` Grupo "Berçário". Critério de mudança de grupo: `[CONFIRMAR]` | Apresentação 2027, capa e p.4 | |
| Como funciona a adaptação (duração, participação da família) | `[CONFIRMAR]` | | |
| Quem acompanha os bebês (função, não dados pessoais) | `[CONFIRMAR]` | | |
| Alimentação: quem acompanha, como entram orientações individuais | `[CONFIRMAR]` A tabela de 2027 lista almoço e jantar como serviço opcional, mas o material não diz como é feito no berçário. | Apresentação 2027, p.7 | |
| Descanso e higiene: como são organizados | `[CONFIRMAR]` | | |
| Como a família recebe informações do dia (canal e frequência) | `[CONFIRMAR]` | | |
| Períodos e horários do berçário | `[EXTRAÍDO]` Meio período (manhã 08:00 às 12:00 ou tarde 13:00 às 17:00) e integral "à combinar", sem distinção por etapa. Confirmar se vale para o berçário. | Apresentação 2027, p.6 | |
| Exemplo real de experiência (contexto, materiais, papel da equipe, observação) | `[CONFIRMAR]` | | |
| Texto da escola sobre a etapa | `[EXTRAÍDO]` "No Berçário, cuidamos com carinho dos bebês, proporcionando um ambiente seguro e acolhedor. Com atividades sensoriais e estímulos gentis, nossos pequeninos começam a explorar o mundo ao seu redor, desenvolvendo laços afetivos essenciais." | Apresentação 2027, p.4 | |

## Proposta editorial

- **H1:** Berçário no Rio Pequeno. **Título SEO:** Berçário no Rio Pequeno | O Pequeno Galileu.
- **Descrição:** Entenda como é a rotina do berçário, quais informações perguntar à equipe e como conhecer os ambientes de O Pequeno Galileu.
- **Ordem:** quem atende → adaptação → alimentação, sono e higiene → brincadeiras → ambientes e equipe → dúvidas e visita.
- **Links obrigatórios:** rotina e cuidados, estrutura e espaços, proposta, matrículas, agendar visita e o artigo de adaptação **quando revisado**.
- **Texto de partida:** [textos-base, Berçário](../../docs/textos-base-site.md).

## Não escrever

- Prática de sono, alimentação ou higiene que a escola não descreveu e que o responsável técnico não revisou.
- "Rotina individualizada" ou "adaptação respeitosa" como promessa sem a prática descrita.
- Práticas de concorrentes (lactário, solário etc.) como se fossem do Galileu.
- Prazo universal de adaptação.
- "Ambiente seguro" como garantia: o texto da escola usa a expressão de modo descritivo; não ampliar para uma afirmação de segurança.

## Registro

| Item | Situação |
| --- | --- |
| Documentos recebidos | Apresentação 2027 (PDF) e flyer de rematrícula 2027, em 02/12/2026; ver [registro de recebimento](../3-documentos-da-escola/RECEBIDOS.md) |
| Rascunho gerado em | 03/12/2026, no código, na linha do informativo (`afa1e52`) |
| Aprovado por / data | — |
| Implementado em (commit) | `afa1e52`; na `main` e na prévia publicada desde 03/12/2026 (`noindex`) |
