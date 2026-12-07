const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export function siteUrl(path: string, origin: URL): string {
  return new URL(`${base}${path.replace(/^\//, '')}`, origin).href;
}

/** Caminho público da página: o build gera `pagina.html`, mas a URL publicada é `/pagina`. */
export function cleanPath(pathname: string): string {
  return pathname.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');
}

export function pageUrl(pathname: string, origin: URL): string {
  const path = cleanPath(pathname);
  return new URL(path === base.slice(0, -1) ? base : path, origin).href;
}
