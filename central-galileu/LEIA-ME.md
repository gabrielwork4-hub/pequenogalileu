# Central do projeto — O Pequeno Galileu

Esta pasta reúne em um só lugar **a versão atual do site, o registro de tudo o que muda e os documentos que alimentam o texto das páginas pendentes**. É o ponto de partida para finalizar o site.

**Criada em:** 02/12/2026 · **Versão do site registrada:** `2f336b4` (13/11/2026)

## O que tem em cada pasta

| Pasta | Para que serve | Comece por |
| --- | --- | --- |
| `1-versao-atual/` | Retrato do site hoje: o que está pronto, o que é provisório, como rodar e como gerar o pacote para a Área de Trabalho. | `VERSAO-ATUAL.md` |
| `2-modificacoes/` | O que já foi feito (histórico) e o registro de cada mudança nova, com motivo, aprovação e commit. | `REGISTRO-DE-MODIFICACOES.md` |
| `3-documentos-da-escola/` | Caixa de entrada dos documentos que a escola entrega, separada por tema, com o registro do que já chegou e as perguntas pendentes. **Os arquivos ficam fora do repositório público.** | `CONFERENCIAS-COM-A-ESCOLA.md` |
| `4-conteudo-das-paginas/` | Uma ficha por página pendente: o que falta, de qual documento vem cada informação e o que não pode ser escrito. | `PAINEL.md` · [Briefings de escrita do blog](4-conteudo-das-paginas/14-briefings-blog.md) |
| `5-referencias/` | Índice dos documentos de planejamento que já existem em `docs/` (arquitetura, briefing, auditoria etc.). | `INDICE.md` |
| `6-planejamento/` | O que trazer para o site, como enquadrar a escola, seções e fotos de cada página, estratégia de busca orgânica e inventário de fotos. | `00-PLANEJAMENTO.md` |

## Como trabalhamos, página por página

1. **Documento chega** e vai para a subpasta do tema em `3-documentos-da-escola/`.
2. **Extraímos os fatos** e os registramos na ficha da página (`4-conteudo-das-paginas/NN-pagina.md`), sempre com a fonte. O fato entra como `[EXTRAÍDO]` e só vira aprovado quando a ficha registra quem aprovou e quando.
3. **Geramos o texto** só com o que está documentado. O que ainda não tem fonte fica marcado como `[CONFIRMAR]` e não vai para o site.
4. **A escola aprova** (direção, coordenação ou secretaria, conforme o assunto) e a data entra na ficha.
5. **O texto entra no código** e a mudança é anotada em `2-modificacoes/REGISTRO-DE-MODIFICACOES.md`. O `PAINEL.md` é atualizado.

## Regras que valem para tudo

- **Nenhum fato entra no site sem documento ou aprovação:** idade, horário, valor, vaga, equipe, rotina, procedimento, autorização. Se não está na ficha com fonte, não é publicado.
- **Temas de saúde, alimentação, segurança e privacidade** passam por revisão de quem é competente no assunto. A regra completa está em [conteúdo sensível](../docs/conteudo-sensivel-ymyl.md).
- **Fotos de crianças** só entram com autorização documentada.
- **Este repositório é público.** Contratos, tabelas de valores internas, dados pessoais de equipe, famílias ou crianças e fotos sem autorização **nunca** devem ser versionados. A pasta `3-documentos-da-escola/` está protegida no `.gitignore`; o que for aprovado para publicação entra apenas como texto na ficha.

## Esta pasta e a Área de Trabalho

O trabalho acontece neste repositório, onde consigo editar e conferir o código. Para ter a mesma pasta no seu computador:

```bash
bash central-galileu/1-versao-atual/gerar-pacote.sh
```

O comando gera `Galileu-Central-AAAA-MM-DD.zip`, com esta pasta e uma cópia do código atual do site. Extraia o zip na Área de Trabalho. Os documentos brutos da escola ficam **nessa cópia local**, que é o lugar certo para eles; ao me enviar um documento, anexe-o na conversa que eu extraio os fatos para a ficha.
