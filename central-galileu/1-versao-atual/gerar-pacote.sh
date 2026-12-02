#!/usr/bin/env bash
#
# Gera um .zip com a central do projeto + uma cópia do código atual do site,
# pronto para ser extraído na Área de Trabalho.
#
# Uso:
#   bash central-galileu/1-versao-atual/gerar-pacote.sh [pasta-de-destino]
#
# Sem argumento, o zip é criado na pasta acima do repositório.
# O que entra no pacote:
#   - tudo de central-galileu/, incluindo os documentos que já estiverem em
#     3-documentos-da-escola/ NESTE computador (eles não vão ao GitHub);
#   - o código do site, na versão do último commit, em 1-versao-atual/codigo-do-site/
#     (sem node_modules, dist ou arquivos fora do git).
#
set -euo pipefail

AQUI="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO="$(git -C "$AQUI" rev-parse --show-toplevel)"
DEST="${1:-$(dirname "$REPO")}"
mkdir -p "$DEST"
DEST="$(cd "$DEST" && pwd)"

DATA="$(date +%F)"
REV="$(git -C "$REPO" rev-parse --short HEAD)"
NOME="Galileu-Central-$DATA"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

# 1. A central
mkdir -p "$TMP/$NOME"
cp -R "$REPO/central-galileu/." "$TMP/$NOME/"

# 2. O código atual do site, a partir do git
mkdir -p "$TMP/$NOME/1-versao-atual/codigo-do-site"
git -C "$REPO" archive --format=tar HEAD -- . ':(exclude)central-galileu' \
  | tar -x -C "$TMP/$NOME/1-versao-atual/codigo-do-site"

# 3. No pacote, o código fica dentro de 1-versao-atual/codigo-do-site/.
#    Ajusta os links relativos que, no repositório, apontam para ../../docs, ../../src e ../../public.
find "$TMP/$NOME" -path "$TMP/$NOME/1-versao-atual/codigo-do-site" -prune -o -name '*.md' -print0 \
  | xargs -0 sed -i -E 's#\.\./\.\./(docs|src|public)/#../1-versao-atual/codigo-do-site/\1/#g'
# O LEIA-ME da raiz fica um nível acima das subpastas e usa ../docs/ (um nível só).
sed -i -E 's#\]\(\.\./(docs|src|public)/#](1-versao-atual/codigo-do-site/\1/#g' "$TMP/$NOME/LEIA-ME.md"

# 4. Identifica a versão empacotada
cat > "$TMP/$NOME/1-versao-atual/PACOTE.txt" <<EOF
Pacote gerado em $DATA
Versão do código: $REV ($(git -C "$REPO" log -1 --format=%cd --date=short))
Mensagem: $(git -C "$REPO" log -1 --format=%s)

Comece por LEIA-ME.md, na raiz desta pasta.
O código do site está em 1-versao-atual/codigo-do-site/.
EOF

# 5. Compacta
SAIDA="$DEST/$NOME.zip"
rm -f "$SAIDA"
( cd "$TMP" && zip -qr "$SAIDA" "$NOME" )

echo "Pacote criado: $SAIDA"
echo "Versão do código: $REV"
