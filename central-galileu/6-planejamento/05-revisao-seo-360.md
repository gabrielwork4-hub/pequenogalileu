# Revisão 360 de SEO técnico e estratégico

Revisão feita em 07/12/2026 sobre a `main` (PRs #1 a #7), com build de prévia e build simulando o lançamento. Dados de busca: Ahrefs, Brasil, consultados em 07/12/2026. Volume é mensal e nacional; "0" quer dizer "abaixo do que o Ahrefs mede", não ausência de busca.

## Resumo

O site já tem base técnica boa para uma escola local: HTML estático, um H1 por página, títulos com "Rio Pequeno", canonical único, `noindex` em toda a prévia, sitemap só no lançamento e `Preschool` em JSON-LD só com dados confirmados. Lighthouse mobile (servidor local, sem compressão): home 96 de performance e 100 de SEO; Berçário 99 e 100; CLS 0 nas duas.

O problema mais sério estava fora do código das páginas: o GitHub Pages responde `/bercario` com **301 para `/bercario/`**, enquanto canonical, sitemap e todos os links internos apontam para `/bercario`. Toda URL "oficial" redirecionava. Este PR corrige isso.

## O que este PR muda

| Item | Antes | Depois | Por quê |
| --- | --- | --- | --- |
| Formato do build | `bercario/index.html` | `bercario.html` (`build.format: 'file'`); o `404.html` leva links antigos `/pagina/` para `/pagina` | O GitHub Pages serve `/bercario` direto do `.html`, sem 301. Canonical, sitemap e links passam a apontar para uma URL que responde 200. |
| JSON-LD da home | só `Preschool` | `WebSite` + `Preschool` (com `logo` e `description`; as turmas só entram depois de confirmadas) | Ajuda o Google a ligar nome do site, marca e escola. |
| Contato | sem schema, sem trilha | `ContactPage` + `Preschool` + `BreadcrumbList` | A página de NAP passa a declarar a mesma entidade da home. |
| Matrículas e Agendar visita | sem trilha | `BreadcrumbList` visível | Mesma navegação e marcação das outras páginas internas. |
| Título de Matrículas | "Matrículas 2027" | "Matrículas 2027 no Rio Pequeno" | Leva a intenção local ao título. |
| Descrição da home | 181 caracteres | 154 caracteres | Cabe no snippet sem corte. |
| Artigos do blog (quando publicados) | `og:type` website, sem schema | `og:type` article, `article:published_time` e `BlogPosting` | Rascunhos continuam sem schema e com `noindex`. |
| Feed RSS | sem descoberta | `<link rel="alternate">` quando houver artigo publicado | — |
| Links do rodapé | 18 px de altura | área de toque ≥ 24 px | Falha "target-size" do Lighthouse (acessibilidade mobile). |

## Dados de busca (Ahrefs, Brasil, 07/12/2026)

| Termo | Volume | KD | Local pack | AI Overview |
| --- | --- | --- | --- | --- |
| creche perto de mim | 3.500 | 2 | não | sim |
| maternal | 1.500 | 0 | não | sim |
| creche particular perto de mim | 1.300 | 0 | sim | sim |
| berçário perto de mim | 900 | 0 | sim | sim |
| creche particular | 800 | 0 | sim | não |
| escola infantil perto de mim | 600 | 43 | não | sim |
| jardim de infância | 450 | 0 | não | sim |
| escola infantil particular | 150 | 45 | sim | não |
| berçário particular | 50 | 0 | não | não |
| escola rio pequeno | 20 | — | — | — |
| berçário / creche / escola infantil + Rio Pequeno ou Butantã | 0 | — | — | — |

Leitura:

- A busca real é "perto de mim" e "particular", e a SERP de "berçário perto de mim" abre com AI Overview e local pack (Instagram e Perfil da Empresa aparecem antes dos sites). Quem ganha essa busca é o **Perfil da Empresa no Google**, com o site como prova. Não há como "ranquear para perto de mim" com texto; há como ter perfil completo, avaliações e site coerente com ele.
- O domínio `opequenogalileu.com` não tem palavra orgânica nem tráfego no Ahrefs hoje: o lançamento parte do zero, sem URLs antigas para redirecionar.
- "creche" aparece mais que "escola infantil" nas buscas de pais. O site usa "Berçário" e "educação infantil"; vale usar "creche" de forma natural no texto da home e do Berçário (ex.: "berçário e creche particular no Rio Pequeno"), sem trocar os nomes das etapas.
- KD baixo em quase tudo: o limite é relevância local e confiança, não autoridade de domínio.

## Recomendações (fora deste PR)

**Antes do lançamento**
1. Confirmar e-mail, horário, idades, turmas e complemento do endereço; só então `preview: false`. O horário confirmado entra também como `openingHoursSpecification`.
2. Conferir o NAP letra por letra entre site, Perfil da Empresa e Instagram (nome, rua, CEP, telefone).
3. Manter a prévia no endereço `github.io`. Na virada para produção, verificar o domínio no GitHub e definir `www.opequenogalileu.net.br` em **Settings → Pages → Custom domain**. [Configurar o DNS para o GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site): apontar o domínio raiz para o Pages e criar um registro CNAME de `www` para `gabrielwork4-hub.github.io`. O Pages redireciona o domínio sem `www` para `www.opequenogalileu.net.br`. Ativar **Enforce HTTPS** quando o certificado estiver disponível.
4. Depois do primeiro deploy com este PR, conferir na prévia que `/bercario` responde 200 e que `/blog` não redireciona (o blog tem `blog.html` e a pasta `blog/`).

**No lançamento**
5. Search Console: propriedade de domínio, envio do sitemap, inspeção da home e das três etapas.
6. Perfil da Empresa: categoria principal "Pré-escola" (ou "Creche"), secundárias por etapa, link do site com UTM, fotos reais, perguntas e respostas e pedido ativo de avaliações às famílias.
7. Medir cliques em WhatsApp, telefone e Maps (eventos) e cruzar com Search Console e Perfil.

**Depois**
8. Blog: publicar só artigos revisados pela escola, cada um ligado à etapa correspondente; perguntas da SERP ("diferença entre creche e berçário", "idade mínima para o berçário", "quanto custa um berçário particular") são bons pontos de partida. A pauta com volume e dificuldade fica na pesquisa própria do blog.
9. Foto da fachada confirmada no schema e no Perfil; `foundingDate` quando a escola confirmar o ano.
10. Não criar páginas por bairro vizinho: com volume 0 nas combinações locais, seriam páginas finas.
