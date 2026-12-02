# Berçário — `/bercario`

| | |
| --- | --- |
| Arquivo no código | [`src/pages/[program].astro`](../../src/pages/[program].astro), template compartilhado pelas três etapas; texto em [`src/data/site.ts`](../../src/data/site.ts), chave `programs.bercario` |
| Lote | 1 — percurso de visita |
| Risco editorial | **Alto** nos trechos de sono, alimentação, higiene e segurança de bebês |
| Quem aprova | Coordenação e responsável operacional competente; especialista quando houver orientação técnica |
| Estado | Aguardando documentos |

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

| Informação | Resposta aprovada | Fonte (documento) | Aprovada por / data |
| --- | --- | --- | --- |
| Idade mínima de ingresso e faixas do berçário | `[CONFIRMAR]` | | |
| Nome dos grupos e critério de mudança de grupo | `[CONFIRMAR]` | | |
| Como funciona a adaptação (duração, participação da família) | `[CONFIRMAR]` | | |
| Quem acompanha os bebês (função, não dados pessoais) | `[CONFIRMAR]` | | |
| Alimentação: quem acompanha, como entram orientações individuais | `[CONFIRMAR]` | | |
| Descanso e higiene: como são organizados | `[CONFIRMAR]` | | |
| Como a família recebe informações do dia (canal e frequência) | `[CONFIRMAR]` | | |
| Períodos e horários do berçário | `[CONFIRMAR]` | | |
| Exemplo real de experiência (contexto, materiais, papel da equipe, observação) | `[CONFIRMAR]` | | |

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

## Registro

| Item | Situação |
| --- | --- |
| Documentos recebidos | — |
| Rascunho gerado em | — |
| Aprovado por / data | — |
| Implementado em (commit) | — |
