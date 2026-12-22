# Registro de modificações

Cada mudança no site ganha uma linha aqui **antes de ir para o código**, com o motivo e a aprovação. Ao implementar, preencha o commit. Assim sempre dá para responder: o que mudou, por quê, quem aprovou e onde está.

**Situação:** `Pode avançar` = não depende de resposta da escola · `Depende` = precisa de documento ou aprovação antes · `Feita` = no código.

## Pendências conhecidas

Levantadas na [auditoria](../../docs/auditoria-blocos-e-enriquecimento.md) e no [plano de finalização](../../docs/plano-finalizacao.md), conferidas contra o código em 02/12/2026.

| ID | Página | Modificação | Motivo | Situação | Depende de |
| --- | --- | --- | --- | --- | --- |
| M-01 | Início | Retirar da home os três cartões de artigos em rascunho ("Rascunho editorial · Ler rascunho"). | O plano pede que rascunhos fiquem fora da home até a aprovação editorial. | Feita (`1d318da`) | — |
| M-02 | Proposta pedagógica | Remover o bloco "O que vamos documentar", que é instrução interna exibida ao público. | A auditoria o classifica como pendente; ele fala do processo de produção, não da escola. | Feita (`1d318da`) | — |
| M-03 | Contato | Acrescentar link e chamada para solicitar visita e conhecer matrículas. | A auditoria aponta o encaminhamento como ausente. | Feita (`1d318da`) | — |
| M-04 | Formulário de visita | Preparar estados de envio, sucesso e erro, sem ativar o envio de dados. | Permite adiantar a interface enquanto o canal é definido. | Substituída: o WhatsApp vem primeiro (D6). A interface do formulário só será feita se a escola optar por ele | — |
| M-05 | Todas | Reunir as respostas aprovadas numa fonte única (`src/data/site.ts`) e fazer as páginas lerem dela. | Evita divergência entre páginas. | Feita (`e9facda`) | — |
| M-06 | Todas | Revisar acessibilidade básica: navegação por teclado, contraste e telas móveis. | O plano lista como item que avança enquanto a escola responde. | Feita em parte (`edf626d`): 0 violações no axe e link de pular; falta conferir com leitor de tela | — |
| M-07 | Projeto | Remover as imagens mock sem uso em `public/images/mocks/`. | Nenhuma página as referencia mais. | Pode avançar | Confirmar que a escola não precisa delas como referência |
| M-08 | Home | Reescrever frases abstratas ("Presença que acolhe", "Uma escola na escala da infância") com fatos e cenas reais. | Diretriz de revitalização editorial do plano. | Feita (`afa1e52`): as frases genéricas da home saíram; entraram os textos da escola | Fichas 01, 09 e 10 |
| M-09 | Home | Incluir bloco de localização, rota e duas ou três respostas curtas antes do convite final. | Previsto na arquitetura e ainda ausente. | Depende | Endereço e horários confirmados (ficha 07) |
| M-10 | Etapas e A escola | Atualizar os avisos de "imagens ilustrativas / fotos provisórias" quando as fotos forem autorizadas. | Hoje os avisos contradizem as fotos reais já exibidas. | Feita (`afa1e52`): avisos de "imagens ilustrativas" removidos. A autorização de imagem das duas fotos com crianças foi registrada em 03/12/2026 (ficha 11) | Autorização de uso (briefing §7) |
| M-11 | Dados centrais | Trocar telefone, WhatsApp, e-mail, endereço completo, horário e idades pelos valores aprovados. | Remover tudo o que é provisório. | Feita em parte (M-31): telefone e WhatsApp liberados separadamente; demais pendências mantidas. | Fichas 02 a 07 |
| M-12 | Marca | Escurecer as letras apagadas do logo. (A imagem de compartilhamento já foi trocada por `og-default.jpg`.) | Decisão de marca registrada no plano. | Depende (a imagem de compartilhamento já foi feita) | Logo oficial e aprovação da direção |
| M-13 | Lançamento | Desligar `preview`, habilitar canais, conferir domínio, sitemap, RSS e indexação. | Etapa 10 do plano. | Depende | Todas as fichas aprovadas |
| M-14 | Início, menu, etapas | Alinhar os nomes das etapas aos da escola (Berçário, Mini Maternal, Maternal I e II, Jardim I e II) e decidir o destino de `/maternal` e `/pre-escola`. | A Apresentação 2027 usa nomes diferentes dos do site. | Feita (`afa1e52`): nomes da escola nas páginas e nos cartões; `/maternal` reúne Mini Maternal e Maternal I e II, `/pre-escola` é o Jardim I e II | [Conferências](../3-documentos-da-escola/CONFERENCIAS-COM-A-ESCOLA.md) 2 e 9 |
| M-15 | Dados centrais | Remover ou confirmar o horário provisório de `site.openingHours` ("segunda a sexta, das 7h às 19h"). Hoje só aparece quando `preview` for desligado. | Nenhum material da escola o traz; a escola informa meio período das 8h às 12h e das 13h às 17h, e integral à combinar. | Feita em parte (`e9facda`): o horário agora é o que o material informa, não confirmado | Conferência 6 |
| M-16 | Início, A escola, Proposta | Incluir a identidade cristã reformada, o Sistema Positivo e os diferenciais declarados pela escola. | O site atual os omite, e são parte do que a família considera ao escolher. | Feita (`afa1e52`): identidade cristã, Sistema Positivo e diferenciais entram como o informativo apresenta | Conferências 8 e 11 |

## Modificações realizadas a partir de agora

| ID | Data | Página(s) | O que mudou | Motivo ou documento de origem | Aprovado por | Commit |
| --- | --- | --- | --- | --- | --- | --- |
| M-01, M-02, M-03 | 03/12/2026 | Início, Proposta, Contato | Rascunhos fora da home; bloco interno fora da proposta; convites à visita e às matrículas no contato. | Fase 1 do planejamento | Você ("Segue", 03/12/2026) | `1d318da` |
| M-05, M-15 | 03/12/2026 | Dados centrais, WhatsApp, agendar visita, rodapé | Dados com `confirmed` e fonte; interruptor `site.config.json`; WhatsApp pronto e desligado com mensagem por página; horário do material no lugar do provisório. | Fase 1 | Você ("Segue") | `e9facda` |
| M-19 | 03/12/2026 | Todas | Fontes locais; logo e fotos em tamanhos responsivos; imagem de compartilhamento JPG; correção do cartão cortado na home. Home: LCP 1.396 para 800 ms. | Fase 1 (desempenho) | Você ("Segue") | `df176b7` |
| M-20 | 03/12/2026 | Todas | Dados estruturados `Preschool` e trilha de navegação; favicon e ícones; link de pular; contraste do rodapé; nome acessível da marca. Axe: 2 violações para 0. | Fase 1 (SEO técnico e acessibilidade) | Você ("Segue") | `edf626d` |
| M-21 | 03/12/2026 | Nenhuma (componentes) | Faixa de confiança, cartão de etapa, grade de atividades e galeria de eventos, mostrados em `/dev/componentes` só em desenvolvimento. | Fase 1 (componentes) | Você ("Segue") | `b71189d` |
| M-08, M-10, M-14, M-16, M-22 | 03/12/2026 | Início, etapas, A escola, Proposta, Matrículas, Perguntas, Contato, Vida na escola (nova) | Estrutura e textos na linha do informativo da escola, sem valores; nomes das etapas como a escola usa; página nova `/vida-na-escola`; "Rotina" sai do menu principal; contato sem texto de bastidor. | Decisão de 03/12/2026: valores não serão publicados; seguir o informativo | Você (03/12/2026). Textos da escola ainda aguardam aprovação da direção | `afa1e52` |
| M-23 | 03/12/2026 | Publicação | `main` atualizada (`2f336b4` para `6040d99`, avanço simples) e prévia publicada no GitHub Pages, com `noindex`. Antes: build simulado em subpasta, 22 rotas sem erro, 966 links sem quebra. Deploy do nosso fluxo com sucesso; o fluxo interno do Jekyll segue falhando, como em todos os envios desde 02/10. | Pergunta "Quer que eu junte a branch à `main`?" | Você ("segue", 03/12/2026) | `6040d99` |

| M-24 | 03/12/2026 | Todas | Textos em preto: títulos em `#000` e textos de apoio em `#1a1a1a` (antes azul-marinho `#1f2b44` e marrom `#5d5148`). A faixa de convite final e a faixa de destaques mantêm o azul-marinho de fundo, com texto claro. Links, rótulos e detalhes seguem nas cores da marca (vinho e verde). Axe: 0 violações. | Pedido de 03/12/2026: letras mais visíveis | Você (03/12/2026) | `9c4c518` |

| M-25 | 03/12/2026 | Todas (verificação) | Validação de links sem alterar o site: 966 links internos e âncoras em 20 páginas, 0 quebrados, na versão de raiz e na de subpasta do GitHub Pages; rastreio no navegador seguindo os links a partir do início (19 páginas, 809 links, 32 arquivos carregados, 0 falhas, 0 imagens quebradas). Sitemap e RSS apontam para rotas existentes. Links externos não puderam ser testados do ambiente de trabalho. | Pedido de 03/12/2026: validar links quebrados | Você (03/12/2026) | `76de885` |
| M-26 | 03/12/2026 | Imagens | Autorização de imagem registrada para as duas fotos com crianças já no site (lupa; livros e notebooks), informada pelo responsável: as fotos foram enviadas à escola, que as autorizou. As duas ficam na prévia. As demais fotos continuam pendentes. | Resposta à pergunta sobre retirar as fotos | Você (03/12/2026) | — |
| M-27 | 03/12/2026 | Publicação | `main` atualizada com os textos em preto (M-24) e os registros. A faixa "Prévia de revisão" existia só na página temporária (não vai à `main`) e foi retirada de lá. | Pedido: "vincular à main, sem essa prévia de revisão" | Você (03/12/2026) | `9c4c518` |

| M-28 | 07/12/2026 | Estrutura e espaços | Seção “Conheça nossos espaços” com horta, refeitório, berçário (com link para a etapa) e ateliê de artes. Os quatro cartões ficam sem foto até a escola disponibilizar os originais autorizados. | Áudio encaminhado da dona da escola (03/12/2026) | Dona da escola (lista de ambientes) | — |

| M-29 | 07/12/2026 | Rodapé, Contato e dados estruturados | Link para o Instagram oficial [@o_pequenogalileu](https://www.instagram.com/o_pequenogalileu/), independente da validação de telefone, WhatsApp e e-mail. | Link enviado por Gabriel | Gabriel (07/12/2026) | — |

| M-30 | 07/12/2026 | Estrutura e espaços; Início | Fotos da horta, do refeitório e do ateliê nos cartões e foto do espaço lúdico na home. Berçário continua sem foto identificada. | Drive e anexos do lote de 07/12; foto de crianças autorizada | Gabriel (07/12/2026, uso de imagem) | — |

| M-31 | 07/12/2026 | Contato, rodapé, CTAs e dados estruturados | Publicar WhatsApp (11) 95737-3127 e telefone fixo (11) 3719-1646, sem exibir o e-mail pendente. Instagram divulga um WhatsApp diferente. | Apresentação 2027, p.6 e p.8; Instagram e fachada para o fixo | Gabriel (07/12/2026, escolha do WhatsApp) | — |

| M-32 | 07/12/2026 | Contato e dados estruturados | Trocar a busca genérica pelo perfil verificado do Google Maps em Contato, `sameAs` e `hasMap`. Endereço e telefone batem; CEP e horários não foram adotados. | Perfil do Google enviado por Gabriel | — | — |

| M-33 | 07/12/2026 | Endereço e dados estruturados | Publicar o CEP 05379-180 no endereço exibido e no `PostalAddress` da escola. O horário do Google continua pendente. | Perfil da Empresa no Google | Gabriel (07/12/2026, publicação do CEP) | — |

| M-34 | 21/12/2026 | Início, cartões de etapas, Proposta pedagógica, Vida na escola, Estrutura e espaços, Perguntas frequentes | Paleta lúdica com vinho institucional, vitrine de fotos da escola, descrições locais, respostas sobre EI e espaços, descrição do Preschool e botões de visita. Os textos das páginas de etapas foram mantidos. Só o Berçário tem foto identificada para o cartão; as outras etapas usam ícones. Biblioteca e Ludoterapia foram apresentadas sem foto identificada, sem oferta por etapa nem alegações clínicas. | Planejamento Novas Frentes e Visual Mais Lúdico, fases 2 e 3; fotos e frentes publicadas na fase 1 (PR #14) | — | — |

| M-35 | 22/12/2026 | Início, etapas, Perguntas frequentes e demais páginas indexáveis | Schema: `openingHoursSpecification` (seg. a sex., 6h40 às 18h40, dado confirmado) no `Preschool`; `Preschool` também nas três páginas de etapa; nó `WebPage` em toda página indexável ligado a `#site` e `#escola`; `FAQPage` em Perguntas frequentes, gerado das mesmas perguntas da página (texto visível sem mudança). Sem `geo`, porque as coordenadas não foram confirmadas. | Auditoria técnica SEO/GEO de 22/12/2026 (melhorias 2 e 3). A troca do modo prévia (M-13) está no PR #27 | Gabriel ("Sim, prepara o PR", 22/12/2026); merge pendente | — |

*(Copie a linha acima a cada nova mudança.)*
