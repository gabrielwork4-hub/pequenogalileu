/** @param {string} value */
const attribute = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;').replaceAll('>', '&gt;');

/** @param {string} destination @param {string} canonical */
export function redirectPage(destination, canonical) {
  const href = attribute(destination);
  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex,follow">
    <meta http-equiv="refresh" content="0; url=${href}">
    <link rel="canonical" href="${attribute(canonical)}">
    <title>Página movida | O Pequeno Galileu</title>
  </head>
  <body>
    <main>
      <h1>Esta página mudou de endereço</h1>
      <p><a href="${href}">Acesse o novo endereço</a>.</p>
    </main>
    <script data-destination="${href}">
      const { search = '', hash = '' } = location;
      if (search || hash) location.replace(document.currentScript.dataset.destination + search + hash);
    </script>
  </body>
</html>`;
}
