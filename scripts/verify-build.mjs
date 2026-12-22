import { readdirSync, readFileSync } from 'node:fs';
import { posix } from 'node:path';
import { runInNewContext } from 'node:vm';
import { parse } from 'parse5';
import config from '../astro.config.mjs';

const dist = new URL('../dist/', import.meta.url);
const { preview, gtmId } = JSON.parse(readFileSync(new URL('../site.config.json', import.meta.url), 'utf8'));
const base = config.base.replace(/\/?$/, '/');
const origin = new URL(config.site).origin;
const instagramUrl = 'https://www.instagram.com/o_pequenogalileu/';
const mapsProfileUrl = 'https://www.google.com/maps?cid=2135161781780163902';
const schoolTelephone = '+551137191646';
const schoolWhatsApp = 'https://wa.me/5511957353127';
const schoolWhatsAppDisplay = '(11) 95735-3127';
const schoolStreetAddress = 'Rua Miguel Sevílio, 175';
const schoolPostalCode = '05379-180';
const schoolGroups = 'Berçário, Mini Maternal, Maternal I e II, Jardim I e II';
const contactEmail = JSON.parse(readFileSync(new URL('../src/data/contact-email.json', import.meta.url), 'utf8'));
const schoolEmail = contactEmail.confirmed ? contactEmail.value : null;
const errors = [];
const expect = (condition, path, description) => {
  if (!condition) errors.push(`${path}: ${description}`);
};

function* filesIn(directory = '') {
  for (const item of readdirSync(new URL(directory, dist), { withFileTypes: true })) {
    const path = posix.join(directory, item.name);
    if (item.isDirectory()) yield* filesIn(`${path}/`);
    else yield path;
  }
}

function* elements(node) {
  if (node.tagName) yield node;
  for (const child of node.childNodes ?? []) yield* elements(child);
}

const attr = (element, name) => element.attrs.find((a) => a.name === name)?.value;
const hasClass = (element, name) => attr(element, 'class')?.split(/\s+/).includes(name);
const text = (node) => node.value ?? (node.childNodes ?? []).map(text).join('');
const normalize = (path) => path.replace(/\/$/, '') || '/';
const files = new Set(filesIn());
const redirects = new Map([['a-escola.html', 'quem-somos']]);
for (const file of files) {
  if (!file.endsWith('.html') || file.endsWith('/index.html') || ['index.html', '404.html'].includes(file)) continue;
  const route = file.slice(0, -'.html'.length);
  redirects.set(`${route}/index.html`, redirects.get(file) ?? route);
}
const hasBlogArticles = [...files].some((file) => file.startsWith('blog/') && file.endsWith('.html') && file !== 'blog/index.html');
const pages = new Map();
const titles = new Map();
const descriptions = new Map();
const sitemap = readFileSync(new URL('sitemap-index.xml', dist), 'utf8');
const sitemapUrls = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]));
const rss = readFileSync(new URL('rss.xml', dist), 'utf8');
const feedArticles = new Set([...rss.matchAll(/<item>.*?<link>([^<]+)<\/link>.*?<\/item>/g)].map((match) => match[1]));
const draftArticles = new Set();
const robots = readFileSync(new URL('robots.txt', dist), 'utf8');
const sitemapDirectives = robots.match(/^sitemap:.*$/gim) ?? [];

function uniqueValue(values, seen, page, label) {
  const value = values[0]?.trim();
  expect(values.length === 1 && value, page, `expected one non-empty ${label}`);
  if (!value) return;
  expect(!seen.has(value), page, `duplicate ${label} also used by ${seen.get(value)}`);
  seen.set(value, page);
}

function verifyCookieChoices(bootstrap, script, path) {
  for (const [saved, blocked] of [[null, false], ['accepted', false], ['rejected', false], [null, true]]) {
    const label = blocked ? 'blocked storage' : saved ?? 'first visit';
    const choiceButton = (cookieChoice) => Object.assign(new EventTarget(), { dataset: { cookieChoice } });
    const accept = choiceButton('accepted');
    const reject = choiceButton('rejected');
    let focused;
    const notice = { hidden: true, querySelectorAll: () => [accept, reject], focus: () => { focused = 'notice'; } };
    const controls = ['policy', 'footer'].map((source) => {
      const button = Object.assign(new EventTarget(), { focus: () => { focused = source; } });
      return { hidden: true, querySelector: () => button };
    });
    let stored = saved;
    const storage = () => { if (blocked) throw new Error('Storage unavailable'); };
    const localStorage = {
      getItem: () => { storage(); return stored; },
      setItem: (_, value) => { storage(); stored = value; },
    };
    const window = new EventTarget();
    let loads = 0;
    let reloads = 0;
    window.location = { reload: () => { reloads += 1; } };
    const document = {
      createElement: () => ({}),
      head: { appendChild: () => {
        loads += 1;
        const consent = window.dataLayer.filter((item) => item[0] === 'consent');
        expect(consent[0]?.[1] === 'default' && consent.at(-1)?.[2]?.analytics_storage === 'granted',
          path, `GTM must load only after analytics consent is granted (${label})`);
      } },
      getElementById: () => notice,
      querySelectorAll: () => controls,
    };
    const context = { document, localStorage, window };
    runInNewContext(bootstrap, context);
    runInNewContext(script, context);
    const defaults = window.dataLayer[0]?.[2];
    expect(defaults?.analytics_storage === (saved === 'accepted' ? 'granted' : 'denied') &&
      ['ad_storage', 'ad_user_data', 'ad_personalization'].every((key) => defaults[key] === 'denied') &&
      notice.hidden === Boolean(saved) && loads === Number(saved === 'accepted'), path, `incorrect initial cookie state (${label})`);
    const expectChoice = (choice, action) => {
      const enabled = Boolean(window.galileuAnalyticsEnabled);
      const previousLoads = loads;
      const previousReloads = reloads;
      const previousCommand = window.dataLayer.at(-1);
      action();
      const accepted = choice === 'accepted';
      expect(notice.hidden === (accepted || choice === 'rejected') && Boolean(window.galileuAnalyticsEnabled) === accepted &&
        loads === previousLoads + Number(accepted && !enabled),
      path, `incorrect notice or tag state after ${choice} (${label})`);
      if (enabled && !accepted) {
        expect(reloads === previousReloads + 1 && window['ga-disable-G-GZE9993Z0L'] &&
          window.dataLayer.at(-1) === previousCommand, path, `revocation must unload GA without sending a ping (${label})`);
      } else {
        const update = window.dataLayer.filter((item) => item[0] === 'consent').at(-1);
        expect(reloads === previousReloads && update?.[1] === 'update' &&
          update[2]?.analytics_storage === (accepted ? 'granted' : 'denied'),
        path, `incorrect consent update after ${choice} (${label})`);
      }
    };
    if (!saved) expectChoice('rejected', () => reject.dispatchEvent(new Event('click')));
    for (const [control, source, choice, button] of [
      [controls[0], 'policy', 'accepted', accept],
      [controls[1], 'footer', 'rejected', reject],
    ]) {
      control.querySelector().dispatchEvent(new Event('click'));
      expect(!control.hidden && !notice.hidden && focused === 'notice', path, `could not open cookie settings from ${source} (${label})`);
      expectChoice(choice, () => button.dispatchEvent(new Event('click')));
      expect(focused === source && stored === (blocked ? saved : choice),
      path, `incorrect cookie choice after ${choice} (${label})`);
    }
    const dispatchStorage = (key, newValue) =>
      window.dispatchEvent(Object.assign(new Event('storage'), { key, newValue }));
    const previousUpdate = window.dataLayer.at(-1);
    dispatchStorage('unrelated', 'accepted');
    expect(window.dataLayer.at(-1) === previousUpdate && notice.hidden, path, 'unrelated storage changes must not affect cookie consent');
    for (const newValue of ['accepted', 'rejected', null]) {
      expectChoice(newValue, () => dispatchStorage('galileu_cookie_consent', newValue));
    }
  }
}

expect(/^User-agent: \*$/m.test(robots) && /^Allow: \/$/m.test(robots) && !/^Disallow:[ \t]*\S/im.test(robots),
  'robots.txt', 'expected crawling to be allowed so crawlers can read page directives');
expect(preview ? sitemapDirectives.length === 0 :
  sitemapDirectives.length === 1 && sitemapDirectives[0] === `Sitemap: ${origin}${base}sitemap-index.xml`,
  'robots.txt', 'sitemap directive does not match the build mode or site URL');
expect(!preview || sitemapUrls.size === 0, 'sitemap-index.xml', 'preview must not list pages for indexing');
for (const [file, target] of redirects) {
  expect(files.has(file), file, 'expected a static redirect page');
  expect(files.has(`${target}.html`) && !redirects.has(`${target}.html`), file, 'redirect must lead directly to a content page');
}

for (const file of files) {
  if (!file.endsWith('.html')) continue;
  const path = `${base}${file.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '')}`;
  const canonical = `${origin}${path === base ? base : normalize(path)}`;
  const nodes = [...elements(parse(readFileSync(new URL(file, dist), 'utf8')))];
  const tags = (tag) => nodes.filter((node) => node.tagName === tag);
  const meta = (name, attribute = 'name') => tags('meta').filter((node) => attr(node, attribute) === name)
    .map((node) => attr(node, 'content'));
  const canonicals = tags('link').filter((node) => attr(node, 'rel') === 'canonical');
  const target = redirects.get(file);
  if (target) {
    const destination = `${base}${target}`;
    const expectedCanonical = `${origin}${destination}`;
    const refresh = meta('refresh', 'http-equiv');
    const directives = meta('robots');
    expect(canonicals.length === 1 && attr(canonicals[0], 'href') === expectedCanonical, path, `expected canonical ${expectedCanonical}`);
    expect(refresh.length === 1 && refresh[0] === `0; url=${destination}`, path, `expected meta refresh to ${destination}`);
    expect(tags('a').some((link) => attr(link, 'href') === destination), path, `expected a fallback link to ${destination}`);
    expect(tags('title').length === 1 && text(tags('title')[0]).trim(), path, 'expected a title for the redirect');
    expect(tags('h1').length === 1, path, 'expected exactly one H1');
    expect(directives.length === 1 && directives[0] === 'noindex,follow', path, 'redirect must remain noindex');
    expect(!sitemapUrls.has(`${origin}${path}`), path, 'redirect must stay out of the sitemap');
    continue;
  }
  expect(meta('refresh', 'http-equiv').length === 0, path, 'content page must not redirect');
  const expectSectionPhoto = (section, name, loading = 'lazy') => {
    const image = section && [...elements(section)].find((node) =>
      node.tagName === 'img' && attr(node, 'src')?.includes(`/${name}.`));
    expect(image && attr(image, 'alt')?.trim() && Number(attr(image, 'width')) > 0 &&
      Number(attr(image, 'height')) > 0 && attr(image, 'srcset') && attr(image, 'loading') === loading &&
      (loading !== 'eager' || attr(image, 'fetchpriority') === 'high'),
    path, `expected responsive ${loading} photo with descriptive alt: ${name}`);
  };
  const sectionById = (id) => tags('section').find((node) => attr(node, 'id') === id);
  const expectVisit = (section) => expect(section && [...elements(section)].some((node) =>
    node.tagName === 'a' && hasClass(node, 'button') && attr(node, 'href') === `${base}agendar-visita`),
  path, 'expected a direct visit button in the program or space section');
  const indexable = !preview && !['404.html', '404/index.html'].includes(file) &&
    (normalize(path) !== `${base}blog` || hasBlogArticles);
  uniqueValue(tags('title').map(text), titles, path, 'title');
  expect(tags('h1').length === 1, path, 'expected exactly one H1');
  for (const image of tags('img')) expect(attr(image, 'alt') !== undefined, path, `missing alt on ${attr(image, 'src')}`);
  {
    expect(tags('footer').some((node) => text(node).includes(`CEP ${schoolPostalCode}`)),
      path, 'expected the confirmed postal code in the footer');
    const isTelephone = (node) => attr(node, 'href') === `tel:${schoolTelephone}`;
    const isWhatsApp = (node) => attr(node, 'href')?.startsWith(`${schoolWhatsApp}?text=`);
    const displaysWhatsAppNumber = (node) => isWhatsApp(node) && text(node).includes(schoolWhatsAppDisplay);
    const linksIn = (region) => tags(region).flatMap((node) => [...elements(node)].filter((child) => child.tagName === 'a'));
    const footerLinks = linksIn('footer');
    expect(footerLinks.some(isTelephone) && footerLinks.some(isWhatsApp), path, 'expected phone and WhatsApp in footer');
    expect(footerLinks.some(displaysWhatsAppNumber), path, 'expected the visible WhatsApp number in the footer');
    const hasSchoolEmail = (node) => attr(node, 'href') === `mailto:${schoolEmail}`;
    expect(schoolEmail ? footerLinks.some(hasSchoolEmail) :
      !tags('a').some((node) => attr(node, 'href')?.startsWith('mailto:')),
      path, 'email links must match the school confirmation');
    expect(tags('a').some((node) => attr(node, 'data-origin') === 'botao-flutuante' && isWhatsApp(node)),
      path, 'expected the official WhatsApp in the floating button');
    const dock = nodes.find((node) => hasClass(node, 'whatsapp-dock'));
    const [body] = tags('body');
    const [html] = tags('html');
    expect(dock?.parentNode === body && hasClass(html, 'has-whatsapp') &&
      [...elements(dock)].some((node) => node.tagName === 'a' && hasClass(node, 'whatsapp-float') && isWhatsApp(node)) &&
      ['header', 'main', 'footer'].every((tag) => body.childNodes.some((node) => node.tagName === tag)),
      path, 'expected document-level content and a separate mobile WhatsApp dock');
    if (gtmId) {
      const notice = nodes.find((node) => attr(node, 'id') === 'aviso-cookies');
      expect(notice && notice.parentNode === body && attr(notice, 'hidden') !== undefined &&
        attr(notice, 'role') === 'region' && attr(notice, 'aria-label') === 'Aviso de cookies' &&
        [...elements(notice)].some((node) => node.tagName === 'a' && attr(node, 'href') === `${base}privacidade`) &&
        tags('footer').some((footer) => [...elements(footer)].some((node) =>
          node.tagName === 'button' && attr(node, 'data-cookie-settings') !== undefined)),
      path, 'expected a hidden cookie notice, privacy link and footer preferences button');
    }
    if (normalize(path) === `${base}privacidade`) {
      const [main] = tags('main');
      for (const term of ['GA4', 'WhatsApp', 'LGPD', schoolEmail].filter(Boolean)) {
        expect(main && text(main).includes(term), path, `expected the privacy policy to mention ${term}`);
      }
      if (gtmId) {
        expect(main && [...elements(main)].some((node) => node.tagName === 'button' && attr(node, 'data-cookie-settings') !== undefined),
          path, 'expected a cookie preferences button in the privacy policy');
        const bootstrap = tags('script').map(text).find((content) => content.includes('googletagmanager.com/gtm.js'));
        const script = tags('script').find((node) => attr(node, 'data-cookie-notice-script') !== undefined);
        expect(bootstrap && script, path, 'expected the GTM bootstrap and cookie notice script');
        if (bootstrap && script) verifyCookieChoices(bootstrap, text(script), path);
      }
    }
    if ([`${base}contato`, `${base}agendar-visita`].includes(normalize(path))) {
      const mainLinks = linksIn('main');
      expect(mainLinks.some(isTelephone) && mainLinks.some(isWhatsApp), path, 'expected phone and WhatsApp in main content');
      if (normalize(path) === `${base}contato`) {
        expect(mainLinks.some(displaysWhatsAppNumber), path, 'expected the visible WhatsApp number in contact content');
        for (const [label, hours] of [
          ['Horário de funcionamento', 'Segunda a sexta: 6h40 às 18h40'],
          ['Horário de secretaria', 'Segunda a sexta: 8h às 11h30 e 13h às 17h'],
        ]) {
          expect(tags('h3').some((node) => text(node) === label &&
            text(node.parentNode).includes(hours)), path, `expected confirmed hours for: ${label}`);
        }
      }
      if (schoolEmail && normalize(path) === `${base}contato`) {
        expect(mainLinks.some(hasSchoolEmail), path, 'expected the confirmed email in contact content');
      }
    }
    if (path === base) {
      expect(tags('a').some((node) => attr(node, 'data-origin') === 'convite-final' && isWhatsApp(node)),
        path, 'expected the official WhatsApp in the final call to action');
    }
  }
  if (path === base || normalize(path) === `${base}contato`) {
    const instagramLink = (node) => node.tagName === 'a' && attr(node, 'href') === instagramUrl;
    const region = path === base ? 'footer' : 'main';
    expect(tags(region).some((node) => [...elements(node)].some(instagramLink)),
      path, `expected the official Instagram link in ${region}`);
  }
  if (normalize(path) === `${base}contato`) {
    expect(tags('main').some((node) => [...elements(node)].some((child) =>
      child.tagName === 'a' && attr(child, 'href') === mapsProfileUrl)),
      path, 'expected the verified Google Maps profile on the contact page');
  }
  if ([`${base}contato`, `${base}quem-somos`].includes(normalize(path))) {
    expect(tags('main').some((node) => text(node).includes(`CEP ${schoolPostalCode}`)),
      path, 'expected the confirmed postal code in main content');
  }
  if (path === base) {
    const trustStrip = tags('section').find((node) => hasClass(node, 'trust-strip'));
    const trustItems = trustStrip ? [...elements(trustStrip)].filter((node) => hasClass(node, 'trust-item')) : [];
    expect(trustItems.some((node) => ['Escola da Inteligência', 'Educação socioemocional'].every((entry) => text(node).includes(entry))),
      path, 'expected the Escola da Inteligência item in the home trust strip');
    expect(['Horticultura', 'Musicalização infantil', 'Ballet', 'Judô', 'Culinária'].every((activity) =>
      trustItems.some((node) => text(node).includes(activity))), path, 'expected the requested activities in the home trust strip');
    expectSectionPhoto(tags('section').find((node) => hasClass(node, 'hero')), 'criancas-investigam-joaninha', 'eager');
    const values = tags('section').find((node) => attr(node, 'id') === 'jeito-galileu');
    expect(values && [...elements(values)].some((node) => node.tagName === 'img' &&
      attr(node, 'src')?.includes('/espaco-ludico-mural-de-lapis.') && attr(node, 'alt')?.trim()),
      path, 'expected the photo of the play space in O jeito Galileu');
    const showcase = sectionById('espacos-e-vivencias');
    for (const name of ['bercario-galileu', 'horta-galileu', 'espaco-maker-culinaria-galileu', 'sala-das-profissoes-galileu', 'sala-ludoterapia-galileu']) {
      expectSectionPhoto(showcase, name);
    }
    const artStudio = showcase && [...elements(showcase)].find((node) =>
      node.tagName === 'a' && attr(node, 'href') === `${base}estrutura-e-espacos#atelie-de-artes`);
    expect(artStudio && text(artStudio).trim() === 'Ateliê de artes', path, 'expected the Ateliê de artes link in the home showcase');
    expectSectionPhoto(artStudio, 'espaco-maker-culinaria-galileu');
    expectVisit(showcase);
  }
  if (path === base || ['proposta-pedagogica', 'quem-somos'].some((page) => normalize(path) === `${base}${page}`)) {
    const cards = tags('article').filter((node) => hasClass(node, 'stage-card'));
    expect(cards.map((card) => text([...elements(card)].find((node) => node.tagName === 'h3') ?? card)).join('|') ===
      'Berçário|Mini Maternal|Maternal I e II|Jardim I e II', path, 'expected the four stage cards');
    expectSectionPhoto(cards[0], 'estimulacao-bercario-galileu');
    for (const [index, name] of ['sala-aula-galileu', 'sala-aula-mural', 'exploracao-materiais-naturais'].entries()) {
      const card = cards[index + 1];
      expectSectionPhoto(card, name);
      expect(card && [...elements(card)].some((node) =>
        node.tagName === 'figcaption' && text(node) === 'Foto ilustrativa de um ambiente da escola'),
        path, 'expected a caption for a photo not identified with the stage');
    }
  }
  if (normalize(path) === `${base}proposta-pedagogica`) {
    expectSectionPhoto(tags('section').find((node) => attr(node, 'id') === 'experiencias'), 'exploracao-materiais-naturais');
    expectVisit(sectionById('escola-da-inteligencia'));
    expectVisit(sectionById('sala-da-ludoterapia'));
  }
  if (normalize(path) === `${base}vida-na-escola`) {
    expectVisit(sectionById('atividades'));
    const gallery = tags('section').find((node) => attr(node, 'id') === 'galeria');
    for (const name of ['criancas-com-lupas', 'atividade-culinaria', 'atividade-estrela-de-papel', 'brincadeira-com-espuma']) {
      expectSectionPhoto(gallery, name);
    }
  }
  if (normalize(path) === `${base}rotina-e-cuidados`) {
    expectSectionPhoto(tags('section').find((node) => attr(node, 'id') === 'adaptacao-e-cuidados'), 'refeicao-ao-ar-livre');
  }
  if (normalize(path) === `${base}estrutura-e-espacos`) {
    expect(tags('h1').map(text)[0] === 'Estrutura e espaços da escola' &&
      tags('title').map(text)[0] === 'Estrutura e espaços | O Pequeno Galileu' &&
      meta('description')[0]?.includes('a estrutura e os espaços do Pequeno Galileu'),
    path, 'expected aligned page heading, title and description');
    const spaces = tags('section').find((node) => attr(node, 'aria-labelledby') === 'conheca-nossos-espacos');
    expectVisit(spaces);
    expectVisit(sectionById('outros-espacos'));
    const list = spaces && [...elements(spaces)].find((node) => node.tagName === 'ul');
    const cards = list?.childNodes.filter((node) => node.tagName === 'li') ?? [];
    const cardsByTitle = new Map(cards.map((card) => {
      const heading = card.childNodes.find((node) => node.tagName === 'h3');
      return [heading && text(heading), card];
    }));
    const spacePhotos = [
      ['Berçário', 'bercario-galileu'],
      ['Horta', 'horta-galileu'],
      ['Ateliê de artes', 'espaco-maker-culinaria-galileu'],
      ['Sala das Profissões', 'sala-das-profissoes-galileu'],
      ['Sala da Ludoterapia', 'sala-ludoterapia-galileu'],
      ['Espaço Culinária', 'refeitorio-galileu'],
    ];
    expect(cards.length === spacePhotos.length, path, 'expected six confirmed spaces in the spaces list');
    const nursery = cardsByTitle.get('Berçário');
    expect(nursery && [...elements(nursery)].some((node) => node.tagName === 'a' && attr(node, 'href') === `${base}bercario`),
      path, 'expected the Berçário card to link to the Berçário page');
    for (const [title, name] of spacePhotos) {
      expectSectionPhoto(cardsByTitle.get(title), name);
    }
    const horta = cardsByTitle.get('Horta');
    expect(horta && attr(horta, 'id') === 'horta', path, 'expected the Horta card to keep the #horta anchor');
    const gallery = tags('section').find((node) => attr(node, 'aria-labelledby') === 'mais-fotos-da-escola');
    expect(gallery && [...elements(gallery)].some((node) => node.tagName === 'h2' && attr(node, 'id') === 'mais-fotos-da-escola'),
      path, 'expected the photo gallery to have a section heading');
    const galleryCards = gallery ? [...elements(gallery)].filter((node) => node.tagName === 'article' && hasClass(node, 'card')) : [];
    for (const [title, name] of [
      ['Sala de estimulação do berçário', 'estimulacao-bercario-galileu'],
      ['Atividades em grupo', 'alunos-computador'],
      ['Sala de aula com mural', 'sala-aula-mural'],
      ['Jogos e brinquedos da Sala da Ludoterapia', 'jogos-ludoterapia-galileu'],
      ['Mesas para atividades em grupo', 'sala-aula-galileu'],
      ['Sala de aula com cortinas cor-de-rosa', 'sala-rosa-galileu'],
      ['Materiais do Ateliê de artes', 'atelie-de-artes-galileu'],
    ]) {
      const photoCard = galleryCards.find((card) => card.childNodes.some((node) => node.tagName === 'h3' && text(node) === title));
      expectSectionPhoto(photoCard, name);
    }
    const main = tags('main')[0];
    expect([...elements(main)].filter((node) => node.tagName === 'a' && attr(node, 'href') === `${base}agendar-visita`)
      .every((link) => hasClass(link, 'button') && text(link) === 'Solicitar uma visita'), path, 'expected consistent visit buttons');
  }
  if (normalize(path) === `${base}matriculas`) {
    const hours = sectionById('horarios');
    expect(hours && ['8h às 12h', '13h às 17h', 'A combinar com a secretaria'].every((entry) => text(hours).includes(entry)),
      path, 'expected the confirmed periods in the enrollment hours table');
  }
  if (normalize(path) === `${base}duvidas-frequentes`) {
    for (const [question, answer] of [
      ['A escola trabalha educação socioemocional?', 'Escola da Inteligência'],
      ['Quais espaços diferenciados a escola oferece?', 'Sala da Ludoterapia'],
    ]) {
      expect(tags('summary').some((node) => text(node) === question && text(node.parentNode).includes(answer)),
        path, `expected a visible answer to: ${question}`);
    }
  }
  expect(canonicals.length === 1 && attr(canonicals[0], 'href') === canonical, path, `expected canonical ${canonical}`);
  uniqueValue(meta('description'), descriptions, path, 'description');
  const ogUrls = meta('og:url', 'property');
  expect(ogUrls.length === 1 && ogUrls[0] === canonical, path, 'og:url must match canonical');
  const ogImages = meta('og:image', 'property');
  const twitterImages = meta('twitter:image');
  expect(ogImages.length === 1 && ogImages[0]?.startsWith(`${origin}${base}`) &&
    twitterImages.length === 1 && twitterImages[0] === ogImages[0], path, 'social images must use the same site URL');
  const directives = meta('robots');
  const blogPost = path.startsWith(`${base}blog/`) && normalize(path) !== `${base}blog`;
  const draft = blogPost && tags('p').some((node) => text(node).startsWith('Rascunho editorial · '));
  if (blogPost) {
    if (draft) draftArticles.add(normalize(path));
    expect(preview || !draft, path, 'draft article must not be generated in production');
    expect(feedArticles.delete(canonical) === !draft, path, 'RSS membership must match article publication status');
    expect(tags('a').some((node) => attr(node, 'href') === `${base}agendar-visita`), path, 'expected a link to schedule a visit');
  }
  if (!draft) {
    expect(!tags('aside').some((node) => text(node).startsWith('Nota de revisão editorial:')),
      path, 'editorial notes are only for drafts');
  }
  expect(directives.length === 1 && directives[0] === (indexable ? 'index,follow' : 'noindex,follow'),
    path, 'robots meta directive does not match the build mode or route');
  expect(sitemapUrls.delete(canonical) === indexable, path, 'sitemap membership does not match indexability');
  const schemas = tags('script').filter((node) => attr(node, 'type') === 'application/ld+json');
  let hasSchoolInstagram = false;
  for (const script of schemas) {
    try {
      const schema = JSON.parse(text(script));
      if (schema['@type'] === 'Preschool') {
        expect(!Object.hasOwn(schema, 'inLanguage'), path, 'inLanguage does not apply to Preschool');
        hasSchoolInstagram = Array.isArray(schema.sameAs) && schema.sameAs.includes(instagramUrl);
        expect(Array.isArray(schema.sameAs) && schema.sameAs.includes(mapsProfileUrl) && schema.hasMap === mapsProfileUrl,
          path, 'expected the verified Google Maps profile in Preschool sameAs and hasMap');
        expect(schema.telephone === schoolTelephone, path, 'expected the confirmed telephone in Preschool');
        expect(schema.address?.['@type'] === 'PostalAddress' &&
          schema.address.streetAddress === schoolStreetAddress &&
          schema.address.postalCode === schoolPostalCode,
        path, 'expected the confirmed street address and postal code in Preschool PostalAddress');
        expect(schoolEmail ? schema.email === schoolEmail : !Object.hasOwn(schema, 'email'),
          path, 'Preschool email must match the school confirmation');
        expect(schema.description?.includes(schoolGroups),
          path, 'expected the confirmed groups in the Preschool description');
        expect(['Escola da Inteligência', 'Culinária', 'Horticultura', 'Espaço Maker', 'Biblioteca', 'Sala das Profissões', 'Sala da Ludoterapia']
          .every((program) => schema.description?.includes(program)),
        path, 'expected the published activities and spaces in the Preschool description');
      }
      if (schema['@type'] !== 'BreadcrumbList') continue;
      const crumbs = schema.itemListElement;
      expect(crumbs.every(({ item }) => item?.startsWith(`${origin}${base}`)) && crumbs.at(-1)?.item === canonical,
        path, 'breadcrumb URLs must use the same site URL and end at the canonical URL');
    } catch {
      expect(false, path, 'invalid JSON-LD');
    }
  }
  if (path === base) expect(hasSchoolInstagram, path, 'expected the official Instagram in Preschool sameAs');
  pages.set(normalize(path), {
    url: canonical,
    ids: new Set(nodes.flatMap((node) => [attr(node, 'id')]).filter(Boolean)),
    links: tags('a').map((node) => attr(node, 'href')).filter((href) => href !== undefined),
  });
}

for (const url of sitemapUrls) expect(false, 'sitemap-index.xml', `unknown URL ${url}`);
for (const url of feedArticles) expect(false, 'rss.xml', `unknown article URL ${url}`);
expect(pages.size > 0, 'dist', 'no HTML pages found; run npm run build first');
let links = 0;
for (const { url, links: hrefs } of pages.values()) {
  for (const href of hrefs) {
    try {
      const target = new URL(href, url);
      if (target.origin !== origin) continue;
      links += 1;
      const pathname = decodeURIComponent(target.pathname);
      const page = pages.get(normalize(pathname));
      if (draftArticles.has(normalize(pathname))) {
        expect(draftArticles.has(normalize(new URL(url).pathname)) || normalize(new URL(url).pathname) === `${base}blog`,
          url, `unexpected link to draft ${href}`);
      }
      const file = pathname.startsWith(base) && pathname.slice(base.length);
      const fragment = decodeURIComponent(target.hash.slice(1));
      expect(page ? !fragment || page.ids.has(fragment) : files.has(file), url, `broken link ${href}`);
    } catch {
      expect(false, url, `invalid link ${href}`);
    }
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Verified ${pages.size} HTML pages, ${redirects.size} static redirects and ${links} internal links (${preview ? 'preview' : 'production'}).`);
}
