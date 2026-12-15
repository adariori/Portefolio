import { chromium } from 'playwright';

const BASE = process.env.BASE_URL ?? 'http://localhost:3000';
const ORDER = [
  'Le Carré Bar & Lounge',
  'Fighting Spirit Karate Club',
  'EventHub',
  'DevBlog',
  'Braise Marine',
  'Portfolio',
  'TechStock',
  'Technop',
];
const ARIORI = 'Adéliyi Ariori';
const LEGAL = 'ARIORI OLOROUNKO';
const VIEWPORTS = [320, 360, 390, 768, 1440];

const checks = [];
const check = (ok, label, detail = '') => {
  checks.push({ ok, label, detail });
  if (!ok) console.error(`FAIL  ${label}${detail ? ` — ${detail}` : ''}`);
};

const browser = await chromium.launch({ headless: true });

async function open(width, lang = 'fr') {
  const context = await browser.newContext({
    viewport: { width, height: 900 },
    reducedMotion: 'reduce',
    locale: lang === 'fr' ? 'fr-FR' : 'en-US',
  });
  const page = await context.newPage();
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(err.message));
  await page.addInitScript((value) => localStorage.setItem('lang', value), lang);
  await page.goto(BASE, { waitUntil: 'load' });
  await page.waitForSelector('#projets article', { timeout: 10000 });
  await page.evaluate(() => {
    const style = document.createElement('style');
    style.textContent = '*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}';
    document.head.appendChild(style);
  });
  await page.waitForTimeout(250);
  return { context, page, errors };
}

/* ---------- Corrections Étape 2 ---------- */

{
  const { context, page } = await open(390);
  const loaderText = await page.evaluate(() => document.querySelector('[data-testid="loader"]')?.innerText ?? '');
  const hasShortName = (text) => text.toLocaleLowerCase('fr').includes(ARIORI.toLocaleLowerCase('fr'));
  check(hasShortName(loaderText), 'loader : nom « Adéliyi Ariori »', loaderText.slice(0, 80));
  check(!/Olorounko|OLOROUNKO/i.test(loaderText), 'loader : pas de nom complet');

  await page.waitForSelector('[data-testid="loader"]', { state: 'detached', timeout: 6000 });
  await page.waitForSelector('nav[aria-label]', { timeout: 3000 });
  const names = await page.evaluate(() => {
    const avatar = document.querySelector('[data-testid="hero-avatar"]');
    const nav = document.querySelector('nav[aria-label]');
    const footer = document.querySelector('footer');
    return {
      avatar: avatar?.textContent ?? '',
      nav: nav?.innerText ?? '',
      navLabel: nav?.getAttribute('aria-label') ?? '',
      footer: footer?.innerText ?? '',
      body: document.body.innerText,
      footerText: footer?.innerText ?? '',
    };
  });
  check(hasShortName(names.avatar), 'avatar : nom court', names.avatar.slice(0, 60));
  check(hasShortName(names.nav) || hasShortName(names.navLabel), 'nav : nom court', names.navLabel);
  check(names.footer.includes(LEGAL), 'footer : nom légal complet', names.footer.slice(0, 100));
  const withoutFooter = names.body.replace(names.footerText, '');
  check(!/Olorounko|OLOROUNKO/i.test(withoutFooter), 'nom complet hors footer légal');
  await context.close();
}

for (const width of VIEWPORTS) {
  const { context, page, errors } = await open(width);

  /* Hero : hiérarchie, aucune césure, lignes mobile */
  const hero = await page.evaluate(() => {
    const h1 = document.querySelector('#accueil h1');
    if (!h1) return null;
    const main = h1.querySelector('.hero-title-main');
    const sub = h1.querySelector('.hero-title-sub');
    const accent = h1.querySelector('.hero-accent');
    const cs = getComputedStyle(h1);
    const mcs = main ? getComputedStyle(main) : null;
    const scs = sub ? getComputedStyle(sub) : null;
    const acs = accent ? getComputedStyle(accent) : null;
    const linesOf = (el) => {
      if (!el) return 0;
      const lh = parseFloat(getComputedStyle(el).lineHeight);
      return lh ? Math.round(el.getBoundingClientRect().height / lh) : 0;
    };
    const visualLines = linesOf(main) + linesOf(sub);
    return {
      text: h1.textContent,
      hyphens: cs.hyphens,
      overflowWrap: cs.overflowWrap,
      fsMain: mcs ? parseFloat(mcs.fontSize) : 0,
      fsSub: scs ? parseFloat(scs.fontSize) : 0,
      accentBg: acs?.backgroundImage ?? '',
      accentBreak: acs?.boxDecorationBreak ?? '',
      visualLines,
      overflow: h1.scrollWidth - h1.clientWidth,
    };
  });
  check(!!hero, `hero présent @${width}`);
  if (hero) {
    check(!hero.text.includes('\u00AD'), `hero sans césure molle @${width}`);
    check(hero.hyphens === 'none', `hero hyphens:none @${width}`, hero.hyphens);
    check(hero.overflowWrap === 'normal', `hero overflow-wrap:normal @${width}`, hero.overflowWrap);
    check(hero.fsSub > 0 && hero.fsSub / hero.fsMain >= 0.5 && hero.fsSub / hero.fsMain <= 0.6, `hiérarchie ~55 % @${width}`, `${hero.fsSub}/${hero.fsMain}`);
    check(/linear-gradient/.test(hero.accentBg), `surlignage en dégradé @${width}`, hero.accentBg.slice(0, 80));
    check(hero.accentBreak === 'clone', `surlignage box-decoration-break:clone @${width}`, hero.accentBreak);
    if (width <= 390) check(hero.visualLines >= 3 && hero.visualLines <= 4, `titre 3–4 lignes @${width}`, String(hero.visualLines));
    check(hero.overflow <= 0, `titre sans débordement @${width}`, String(hero.overflow));
  }

  /* Projets : ordre, 8 cartes, contenu, captures visibles */
  await page.evaluate(async () => {
    for (const article of document.querySelectorAll('#projets article')) {
      article.scrollIntoView({ block: 'center' });
      await new Promise((resolve) => setTimeout(resolve, 120));
    }
    window.scrollTo(0, 0);
    const imgs = [...document.querySelectorAll('#projets article img')];
    await Promise.all(
      imgs.map((img) =>
        img.complete
          ? Promise.resolve()
          : new Promise((resolve) => {
              img.addEventListener('load', resolve, { once: true });
              img.addEventListener('error', resolve, { once: true });
            }),
      ),
    );
    await new Promise((resolve) => setTimeout(resolve, 150));
  });
  const projects = await page.evaluate(() => {
    const section = document.querySelector('#projets');
    const articles = [...(section?.querySelectorAll('article') ?? [])];
    return {
      count: articles.length,
      names: articles.map((a) => a.querySelector('h3')?.textContent?.trim() ?? ''),
      tiers: articles.map((a) => a.dataset.tier ?? ''),
      images: articles.every((a) => {
        const img = a.querySelector('img');
        return img && img.getBoundingClientRect().width > 40 && img.complete && img.naturalWidth > 0;
      }),
      descriptions: articles.every((a) => (a.querySelector('[data-project-description]')?.textContent?.trim().length ?? 0) > 40),
      tags: articles.every((a) => a.querySelectorAll('[data-project-tags] li').length >= 3),
      siteLinks: articles.filter((a) => a.querySelector('[data-link="site"]')).length,
      repoLinks: articles.filter((a) => a.querySelector('[data-link="repo"]')).length,
      badges: section?.innerText ?? '',
      sectionOverflow: section ? section.scrollWidth - section.clientWidth : 0,
    };
  });
  check(projects.count === 8, `8 projets dans le DOM @${width}`, String(projects.count));
  check(JSON.stringify(projects.names) === JSON.stringify(ORDER), `ordre des projets @${width}`, projects.names.join(' | '));
  check(JSON.stringify(projects.tiers) === JSON.stringify(['1', '1', '2', '2', '3', '3', '3', '3']), `3 niveaux 2/2/4 @${width}`, projects.tiers.join(''));
  check(projects.images, `captures visibles sans survol @${width}`);
  check(projects.descriptions, `descriptions présentes @${width}`);
  check(projects.tags, `tags présents @${width}`);
  check(projects.siteLinks === 6, `liens site = 6 @${width}`, String(projects.siteLinks));
  check(projects.repoLinks === 8, `liens GitHub = 8 @${width}`, String(projects.repoLinks));
  check(projects.badges.includes('50 tests Pest') && projects.badges.includes('29 tests Pest'), `badges de rigueur @${width}`);
  check(projects.sectionOverflow <= 0, `section projets sans débordement @${width}`, String(projects.sectionOverflow));

  /* Menu / nav : aucun lien coupé */
  const nav = await page.evaluate(() => {
    const navLinks = [...document.querySelectorAll('nav a')];
    return navLinks.map((a) => ({
      text: a.textContent?.trim() ?? '',
      overflow: a.scrollWidth - a.clientWidth,
    }));
  });
  check(nav.every((l) => l.overflow <= 0), `nav sans lien coupé @${width}`, nav.filter((l) => l.overflow > 0).map((l) => l.text).join(', '));

  if (width < 768) {
    await page.getByRole('button', { name: /ouvrir le menu|open menu/i }).click();
    await page.waitForSelector('#mobile-menu');
    const menu = await page.evaluate(() => {
      const links = [...document.querySelectorAll('#mobile-menu [data-testid="menu-link"]')];
      return {
        links: links.map((a) => ({
          text: a.textContent?.trim() ?? '',
          overflow: a.scrollWidth - a.clientWidth,
          fs: parseFloat(getComputedStyle(a).fontSize),
        })),
        indices: links.map((a) => {
          const el = a.querySelector('[data-testid="menu-index"]');
          if (!el) return null;
          const r = el.getBoundingClientRect();
          return { w: Math.round(r.width), visible: getComputedStyle(el).visibility !== 'hidden' && r.width > 0 };
        }),
      };
    });
    check(menu.links.length === 5, `menu 5 liens @${width}`, String(menu.links.length));
    check(menu.links.every((l) => l.overflow <= 0), `menu sans lien coupé @${width}`, menu.links.filter((l) => l.overflow > 0).map((l) => `${l.text}:${l.overflow}`).join(', '));
    check(menu.indices.every((i) => i && i.visible && i.w > 8), `numéros de menu visibles @${width}`, JSON.stringify(menu.indices));
    const expected = width <= 320 ? 24 : width <= 390 ? 30 : 28;
    check(menu.links.every((l) => Math.abs(l.fs - expected) <= 3), `taille liens menu ~${expected}px @${width}`, menu.links.map((l) => l.fs).join(','));
    await context.close();
  } else {
    await context.close();
  }

  check(errors.length === 0, `0 erreur console @${width}`, errors.slice(0, 2).join(' | '));
}

/* EN */
for (const width of [390, 1440]) {
  const { context, page, errors } = await open(width, 'en');
  const en = await page.evaluate(() => ({
    names: [...document.querySelectorAll('#projets article h3')].map((h) => h.textContent?.trim()),
    body: document.body.innerText,
    site: [...document.querySelectorAll('[data-link="site"]')].map((a) => a.textContent?.trim()),
  }));
  check(JSON.stringify(en.names) === JSON.stringify(ORDER), `EN ordre des projets @${width}`, en.names.join(' | '));
  check(en.body.includes('View site') && en.body.includes('GitHub'), `EN liens traduits @${width}`);
  check(!/\b(projects|nav|hero)\.[a-zA-Z]/.test(en.body), `EN aucune clé brute @${width}`);
  check(en.site.every((s) => s.includes('View site')), `EN boutons site unifiés @${width}`, en.site.join(','));
  check(errors.length === 0, `EN 0 erreur console @${width}`, errors.slice(0, 2).join(' | '));
  await context.close();
}

await browser.close();

const failed = checks.filter((c) => !c.ok);
console.log(`\n${checks.length - failed.length}/${checks.length} checks OK`);
if (failed.length) {
  console.error(`\n${failed.length} échec(s).`);
  process.exit(1);
}
