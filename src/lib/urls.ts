const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export function siteUrl(path: string, origin: URL): string {
  return new URL(`${base}${path.replace(/^\//, '')}`, origin).href;
}

export function pageUrl(pathname: string, origin: URL): string {
  return new URL(pathname === base.slice(0, -1) ? base : pathname, origin).href;
}
