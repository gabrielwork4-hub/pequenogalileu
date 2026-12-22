/** Eventos de clique e interação enviados ao dataLayer (lidos pelo GTM). */
type Params = { destino_id?: string; faq_id?: string };
declare global {
  interface Window {
    galileuAnalyticsEnabled?: boolean;
  }
}

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
const layer = ((window as any).dataLayer ||= []) as Record<string, unknown>[];

const slug = (text: string) =>
  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 90);

function pageId(pathname: string): string {
  const path = pathname.startsWith(base) ? pathname.slice(base.length) : pathname.replace(/^\//, '');
  return slug(path.replace(/(^|\/)index(\.html)?$/, '').replace(/\.html$/, '')) || 'inicio';
}

function position(el: Element): string {
  const origin = el.getAttribute('data-origin');
  if (origin) return slug(origin);
  if (el.closest('.mobile-menu')) return 'menu_mobile';
  if (el.closest('.site-header')) return 'cabecalho';
  if (el.closest('footer')) return 'rodape';
  return 'conteudo';
}

function send(event: string, el: Element, params: Params = {}) {
  if (!window.galileuAnalyticsEnabled) return;
  // Chaves sempre presentes: evita que o GTM reaproveite o valor do evento anterior.
  layer.push({ event, pagina_id: pageId(location.pathname), cta_posicao: position(el), destino_id: undefined, faq_id: undefined, ...params });
}

function onClick(e: MouseEvent) {
  if (e.type === 'auxclick' && e.button !== 1) return;
  const link = (e.target as Element).closest?.('a[href]') as HTMLAnchorElement | null;
  if (!link || link.classList.contains('skip-link')) return;
  const url = new URL(link.href);

  if (url.protocol === 'tel:') return send('telefone_click', link);
  if (url.protocol === 'mailto:') return send('email_click', link);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  const host = url.hostname.replace(/^www\./, '');
  if (host === 'wa.me' || host.endsWith('whatsapp.com')) return send('whatsapp_click', link);
  if (/(^|\.)google\.com(\.br)?$/.test(host) && url.pathname.startsWith('/maps')) return send('mapa_click', link, { destino_id: 'google_maps' });
  if (host === 'instagram.com') return send('social_click', link, { destino_id: 'instagram' });

  if (url.origin !== location.origin) {
    const destino = host === 'colegiojjr.com.br' ? 'colegio_jjr'
      : host.endsWith('mec.gov.br') ? 'bncc_mec'
      : url.pathname.includes('caderneta') ? 'caderneta_crianca_ms'
      : 'outro';
    return send('link_externo_click', link, { destino_id: destino });
  }

  const page = pageId(url.pathname);
  const section = slug(url.hash.slice(1));
  if (page === 'agendar_visita') return send('visita_cta_click', link, { destino_id: 'agendar_visita' });
  if (page === 'matriculas') {
    const destino = section === 'horarios' || section === 'documentos' ? `matriculas_sec_${section}` : 'matriculas';
    return send('matricula_cta_click', link, { destino_id: destino });
  }
  send('navegacao_click', link, { destino_id: section ? `${page}_sec_${section}` : page });
}

document.addEventListener('click', onClick, true);
document.addEventListener('auxclick', onClick, true);

// "toggle" não borbulha: escutado na fase de captura.
document.addEventListener('toggle', (e) => {
  const details = e.target as HTMLDetailsElement;
  if (!details.open) return;
  if (details.classList.contains('mobile-menu')) return send('menu_open', details);
  const question = details.querySelector('summary')?.textContent?.trim();
  if (question) send('faq_open', details, { faq_id: slug(question) });
}, true);
