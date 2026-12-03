# Registro de modificações

Cada mudança no site ganha uma linha aqui **antes de ir para o código**, com o motivo e a aprovação. Ao implementar, preencha o commit. Assim sempre dá para responder: o que mudou, por quê, quem aprovou e onde está.

**Situação:** `Pode avançar` = não depende de resposta da escola · `Depende` = precisa de documento ou aprovação antes · `Feita` = no código.

## Pendências conhecidas

Levantadas na [auditoria](../../docs/auditoria-blocos-e-enriquecimento.md) e no [plano de finalização](../../docs/plano-finalizacao.md), conferidas contra o código em 02/12/2026.

| ID | Página | Modificação | Motivo | Situação | Depende de |
| --- | --- | --- | --- | --- | --- |
| M-01 | Início | Retirar da home os três cartões de artigos em rascunho ("Rascunho editorial · Ler rascunho"). | O plano pede que rascunhos fiquem fora da home até a aprovação editorial. | Pode avançar | — |
| M-02 | Proposta pedagógica | Remover o bloco "O que vamos documentar", que é instrução interna exibida ao público. | A auditoria o classifica como pendente; ele fala do processo de produção, não da escola. | Pode avançar | — |
| M-03 | Contato | Acrescentar link e chamada para solicitar visita e conhecer matrículas. | A auditoria aponta o encaminhamento como ausente. | Pode avançar | — |
| M-04 | Formulário de visita | Preparar estados de envio, sucesso e erro, sem ativar o envio de dados. | Permite adiantar a interface enquanto o canal é definido. | Pode avançar | — |
| M-05 | Todas | Reunir as respostas aprovadas numa fonte única (`src/data/site.ts`) e fazer as páginas lerem dela. | Evita divergência entre páginas. | Pode avançar | — |
| M-06 | Todas | Revisar acessibilidade básica: navegação por teclado, contraste e telas móveis. | O plano lista como item que avança enquanto a escola responde. | Pode avançar | — |
| M-07 | Projeto | Remover as imagens mock sem uso em `public/images/mocks/`. | Nenhuma página as referencia mais. | Pode avançar | Confirmar que a escola não precisa delas como referência |
| M-08 | Home | Reescrever frases abstratas ("Presença que acolhe", "Uma escola na escala da infância") com fatos e cenas reais. | Diretriz de revitalização editorial do plano. | Depende | Fichas 01, 09 e 10 |
| M-09 | Home | Incluir bloco de localização, rota e duas ou três respostas curtas antes do convite final. | Previsto na arquitetura e ainda ausente. | Depende | Endereço e horários confirmados (ficha 07) |
| M-10 | Etapas e A escola | Atualizar os avisos de "imagens ilustrativas / fotos provisórias" quando as fotos forem autorizadas. | Hoje os avisos contradizem as fotos reais já exibidas. | Depende | Autorização de uso (briefing §7) |
| M-11 | Dados centrais | Trocar telefone, WhatsApp, e-mail, endereço completo, horário e idades pelos valores aprovados; ligar `contactReady`. | Remover tudo o que é provisório. | Depende | Fichas 02 a 07 |
| M-12 | Marca | Escurecer as letras apagadas do logo. (A imagem de compartilhamento já foi trocada por `og-default.jpg`.) | Decisão de marca registrada no plano. | Depende | Logo oficial e aprovação da direção |
| M-13 | Lançamento | Desligar `preview`, habilitar canais, conferir domínio, sitemap, RSS e indexação. | Etapa 10 do plano. | Depende | Todas as fichas aprovadas |
| M-14 | Início, menu, etapas | Alinhar os nomes das etapas aos da escola (Berçário, Mini Maternal, Maternal I e II, Jardim I e II) e decidir o destino de `/maternal` e `/pre-escola`. | A Apresentação 2027 usa nomes diferentes dos do site. | Depende | [Conferências](../3-documentos-da-escola/CONFERENCIAS-COM-A-ESCOLA.md) 2 e 9 |
| M-15 | Dados centrais | Remover ou confirmar o horário provisório de `site.openingHours` ("segunda a sexta, das 7h às 19h"). Hoje só aparece quando `preview` for desligado. | Nenhum material da escola o traz; a escola informa meio período das 8h às 12h e das 13h às 17h, e integral à combinar. | Depende | Conferência 6 |
| M-16 | Início, A escola, Proposta | Incluir a identidade cristã reformada, o Sistema Positivo e os diferenciais declarados pela escola. | O site atual os omite, e são parte do que a família considera ao escolher. | Depende | Conferências 8 e 11 |

## Modificações realizadas a partir de agora

| ID | Data | Página(s) | O que mudou | Motivo ou documento de origem | Aprovado por | Commit |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | — | — | — | — | — |

*(Copie a linha acima a cada nova mudança.)*
