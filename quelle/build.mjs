// Seitengenerator für seetal-print.ch
// Aufruf:  node quelle/build.mjs   → schreibt alle HTML-Seiten nach /website
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { firma, nav, warum, referenzen, kunden, laufband, galerie, schritteStart, kategorien, werteListe } from './inhalte.mjs';
import { ico, bigReg, why as whyIco, werte as werteIco, steps as stepArt, verfahren, folien, banner as bannerArt, kleber } from './grafiken.mjs';
import { unterseiten } from './unterseiten.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = join(ROOT, '..', 'website');
const M = JSON.parse(readFileSync(join(ROOT, 'bilder.json'), 'utf8'));
const VERSION = '20261218e';
const ART = { verfahren, folien, banner: bannerArt, kleber };

let P = ''; // relativer Pfad zur Wurzel der aktuellen Seite
let SUB = ''; // aktive Unterseite (für die Navigation)
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const home = () => P || './';
const asset = (p) => `${P}assets/${p}`;

// ---------- Bilder ----------
function pic(name, alt, { sizes = '(min-width: 960px) 50vw, 100vw', eager = false, cls = '' } = {}) {
  const big = M[`img/${name}-1600.webp`], small = M[`img/${name}-800.webp`];
  if (!big) throw new Error('Bild fehlt: ' + name);
  return `<img${cls ? ` class="${cls}"` : ''} src="${asset(`img/${name}-1600.webp`)}" srcset="${asset(`img/${name}-800.webp`)} ${small[0]}w, ${asset(`img/${name}-1600.webp`)} ${big[0]}w" sizes="${sizes}" width="${big[0]}" height="${big[1]}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
// Bild im Druckbogen: Schnittmarken + Druckkopf-Enthüllung + Parallaxe im Rahmen.
// Kleine Bilder (Galerien, Mosaik-Kacheln) bekommen nichts davon: { small: true }
function fig(name, alt, { cls = '', zoom = false, sizes, eager = false, small = false, inner = !small, print = !small, marks = !small, caption = '' } = {}) {
  const img = pic(name, alt, { sizes, eager });
  const frame = zoom
    ? `<button type="button" class="frame${inner ? ' frame--inner' : ''}" data-lb="${asset(`img/${name}-1600.webp`)}" data-cap="${esc(alt)}" aria-label="Bild vergrössern: ${esc(alt)}">${img}</button>`
    : `<div class="frame${inner ? ' frame--inner' : ''}">${img}</div>`;
  return `<figure class="${marks ? 'crop' : 'pic'}${print ? ' print' : ''}${zoom ? ' zoomable' : ''}${cls ? ' ' + cls : ''}">${frame}${print ? '<span class="head"></span>' : ''}${caption}</figure>`;
}

// ---------- Kopf / Navigation ----------
function header(active) {
  const items = nav.map((n) => {
    const cur = active === n.key ? ' aria-current="page"' : '';
    if (!n.subs) return `<li class="nav__item"><a class="nav__link" href="${P}${n.href}"${cur}>${n.label}</a></li>`;
    const subs = n.subs.map((s) => `<li><a href="${P}${s.old}/"${SUB === s.id ? ' aria-current="page"' : ''}><strong>${s.label}</strong><span>${s.note}</span></a></li>`).join('');
    return `<li class="nav__item has-panel" data-c="${n.key}">
      <a class="nav__link" href="${P}${n.href}"${cur}>${n.label}</a>
      <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="panel-${n.key}"><span class="sr-only">${n.label}: Unterseiten anzeigen</span>${ico.chev}</button>
      <div class="nav__panel" id="panel-${n.key}">
        <div class="panel__intro"><div class="frame">${pic(n.img, '', { sizes: '210px' })}</div><strong>${n.title}</strong><p>${n.text}</p></div>
        <ul class="panel__list">${subs}<li><a class="panel__all" href="${P}${n.href}"><strong>Alles zu ${n.label}</strong><span>Verfahren, Materialien und häufige Fragen</span></a></li></ul>
      </div>
    </li>`;
  }).join('');

  const mitems = nav.map((n) => {
    const subs = n.subs ? `<div class="mnav__sub"><div><ul>${n.subs.map((s) => `<li><a href="${P}${s.old}/">${s.label}</a></li>`).join('')}</ul></div></div>` : '';
    const acc = n.subs ? `<button class="mnav__acc" type="button" aria-expanded="false"><span class="sr-only">${n.label}: Unterseiten</span>${ico.chev}</button>` : '';
    const c = { textil: 'var(--magenta)', beschriftung: 'var(--cyan)', banner: 'var(--yellow)', aufkleber: 'var(--green)' }[n.key] || 'var(--ink)';
    return `<li class="mnav__item" style="--c:${c}"><div class="mnav__row"><a href="${P}${n.href}"${active === n.key ? ' aria-current="page"' : ''}>${n.label}</a>${acc}</div>${subs}</li>`;
  }).join('');

  return `<a class="skip" href="#inhalt">Zum Inhalt springen</a>
<div class="progress" aria-hidden="true"></div>
<header class="hdr" data-hdr>
  <div class="hdr__util">
    <div class="wrap">
      <span class="util__text">Druckerei & Werbetechnik im Luzerner Seetal</span>
      <div class="util__right">
        <a href="${firma.telHref}">${ico.phone}${firma.tel}</a>
        <a href="mailto:${firma.mail}">${ico.mail}<span class="util__text">${firma.mail}</span></a>
        <span class="util__social util__text">
          <a href="${firma.social.instagram}" rel="noopener" target="_blank" aria-label="Seetal-Print auf Instagram">${ico.instagram}</a>
          <a href="${firma.social.facebook}" rel="noopener" target="_blank" aria-label="Seetal-Print auf Facebook">${ico.facebook}</a>
          <a href="${firma.social.linkedin}" rel="noopener" target="_blank" aria-label="Seetal-Print auf LinkedIn">${ico.linkedin}</a>
        </span>
      </div>
    </div>
  </div>
  <div class="hdr__bar">
    <div class="wrap">
      <a class="hdr__logo" href="${home()}"><img src="${asset('img/logo/logo.svg')}" width="138" height="57" alt="Seetal-Print – zur Startseite"></a>
      <nav class="nav" aria-label="Hauptnavigation"><ul class="nav__list">${items}</ul></nav>
      <a class="btn btn--small hdr__cta" href="${P}kontakt/#angebot" data-magnetic>Angebot anfordern</a>
      <button class="burger" type="button" aria-expanded="false" aria-controls="mnav"><i></i><i></i><i></i><span class="sr-only">Menü</span></button>
    </div>
  </div>
</header>
<div class="mnav" id="mnav" aria-label="Menü">
  <ul class="mnav__list">${mitems}</ul>
  <div class="mnav__foot">
    <a class="btn" href="${P}kontakt/#angebot">Angebot anfordern ${ico.arrow}</a>
    <div class="mnav__contact"><a href="${firma.telHref}">${firma.tel}</a><a href="mailto:${firma.mail}">${firma.mail}</a></div>
  </div>
</div>`;
}

function footer() {
  return `<footer class="ftr mat--dark on-dark">
  <div class="wrap">
    <div class="ftr__grid">
      <div class="ftr__brand">
        <img src="${asset('img/logo/logo-light.svg')}" width="170" height="70" alt="Seetal-Print">
        <p>Ob Werbetechnik, Printprodukte oder personalisierte Artikel – wir bringen Ihre Ideen präzise und kreativ aufs Material. Für Unternehmen, Vereine und Privatpersonen.</p>
        <a class="btn" href="${P}kontakt/#angebot" data-magnetic>Angebot anfordern</a>
      </div>
      <div class="ftr__contact">
        <h2>Kontakt</h2>
        <address>
          <span>${firma.name}</span><span>${firma.strasse}</span><span>CH-${firma.plz} ${firma.ort}</span>
          <a href="${firma.telHref}" style="margin-top:.6rem">${ico.phone}${firma.tel}</a>
          <a href="mailto:${firma.mail}">${ico.mail}${firma.mail}</a>
          <a href="${firma.maps}" rel="noopener" target="_blank">${ico.pin}Route planen</a>
        </address>
      </div>
      <nav aria-label="Menü im Fussbereich">
        <h2>Menü</h2>
        <ul>
          <li><a href="${home()}">Start</a></li>
          ${nav.map((n) => `<li><a href="${P}${n.href}">${n.label}</a></li>`).join('')}
          <li><a href="${P}kontakt/#angebot">Angebot anfordern</a></li>
        </ul>
      </nav>
      <div class="ftr__social">
        <h2>Folge uns</h2>
        <ul>
          <li><a href="${firma.social.facebook}" rel="noopener" target="_blank">${ico.facebook}Facebook</a></li>
          <li><a href="${firma.social.linkedin}" rel="noopener" target="_blank">${ico.linkedin}LinkedIn</a></li>
          <li><a href="${firma.social.instagram}" rel="noopener" target="_blank">${ico.instagram}Instagram</a></li>
        </ul>
      </div>
    </div>
    <div class="ftr__bottom">
      <span>© <span data-year>2026</span> Seetal-Print, Jasmin Fischbacher</span>
      <ul>
        <li><a href="${P}impressum/">Impressum</a></li>
        <li><a href="${P}datenschutz/">Datenschutz</a></li>
        <li><a href="${P}agbs/">AGB's</a></li>
        <li><button class="totop" type="button" data-totop>Nach oben ${ico.up}</button></li>
      </ul>
    </div>
  </div>
  <div class="colorbar" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>
</footer>
<div class="cursor-img" aria-hidden="true"></div>
<div class="lb" role="dialog" aria-modal="true" aria-label="Bildansicht" hidden>
  <span class="lb__count" aria-live="polite"></span>
  <button class="lb__close" type="button" aria-label="Schliessen">${ico.close}</button>
  <button class="lb__prev" type="button" aria-label="Vorheriges Bild">${ico.prev}</button>
  <figure class="lb__fig"><img alt=""><figcaption></figcaption></figure>
  <button class="lb__next" type="button" aria-label="Nächstes Bild">${ico.next}</button>
</div>`;
}

function layout({ title, desc, path, cat = '', active = '', body, jsonld = [], robots = '' }) {
  const canonical = `${firma.url}/${path}`;
  const ld = jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n');
  return `<!DOCTYPE html>
<html lang="de-CH" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${robots ? `<meta name="robots" content="${robots}">` : `<link rel="canonical" href="${canonical}">`}
<meta name="theme-color" content="#0f2a30">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Seetal-Print">
<meta property="og:locale" content="de_CH">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${firma.url}/assets/img/og-seetal-print.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${P}favicon.ico" sizes="48x48">
<link rel="icon" href="${asset('icons/favicon-32.png')}" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="${asset('icons/apple-touch-icon.png')}">
<link rel="manifest" href="${P}site.webmanifest">
<link rel="preload" href="${asset('fonts/archivo-latin.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${asset('css/style.css')}?v=${VERSION}">
<script>document.documentElement.classList.replace('no-js','js')</script>
${ld}
</head>
<body${cat ? ` data-cat="${cat}"` : ''}>
${header(active)}
<main id="inhalt" tabindex="-1">
${body}
</main>
${footer()}
<script src="${asset('js/lenis.min.js')}" defer></script>
<script src="${asset('js/main.js')}?v=${VERSION}" defer></script>
</body>
</html>
`;
}

// ---------- wiederverwendbare Abschnitte ----------
const head2 = (h, p = '', { split = false, cls = 'h2' } = {}) =>
  `<div class="section-head${split ? ' section-head--split' : ''}"><h2 class="${cls}">${h}</h2>${p ? `<p class="lead">${p}</p>` : ''}</div>`;

function whySection() {
  return `<section class="section mat--dark on-dark" aria-labelledby="warum-h" style="overflow:hidden">
  ${bigReg}
  <div class="wrap" style="position:relative">
    <div class="section-head"><h2 class="h2" id="warum-h">Warum Seetal-Print</h2></div>
    <ul class="why">${warum.map((w, i) => `<li>${whyIco[w.icon]}<h3>${w.h}</h3><p>${w.p}</p></li>`).join('')}</ul>
  </div>
</section>`;
}

function stepsSection(list, title = 'So einfach geht’s', sub = 'Vom ersten Gespräch bis zum fertigen Produkt – persönlich begleitet.') {
  return `<section class="section" aria-labelledby="steps-h">
  <div class="wrap">
    ${head2(title, sub).replace('<h2 class="h2">', '<h2 class="h2" id="steps-h">')}
    <div style="position:relative">
      <svg class="steps__cut" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true"><path d="M80 60 C 260 -10, 380 130, 520 60 S 800 -10, 960 60"/></svg>
      <ol class="steps">${list.map((s, i) => `<li class="step"><div class="step__art"><span class="step__num">${i + 1}</span>${stepArt[s.art]}</div><h3>${s.h}</h3><p>${s.p}</p></li>`).join('')}</ol>
    </div>
  </div>
</section>`;
}

function quotesSection() {
  return `<section class="section section--paper2" aria-labelledby="ref-h">
  <div class="wrap">
    ${head2('Referenzen & Feedback', 'Was Kundinnen und Kunden über die Zusammenarbeit sagen.').replace('<h2 class="h2">', '<h2 class="h2" id="ref-h">')}
    <ul class="quotes">${referenzen.map((r, i) => `<li data-parallax="${[0.04, -0.05, 0.02][i]}"><figure class="qcard">${ico.quote}<blockquote><p style="margin:0">${r.text}</p></blockquote><figcaption><b>${r.name}</b>${r.firma}</figcaption></figure></li>`).join('')}</ul>
  </div>
</section>`;
}

function logosBand() {
  return `<section class="logos-band mat--dark on-dark" aria-labelledby="kunden-h">
  <div class="wrap">
    <h2 id="kunden-h">Einige unserer Kunden</h2>
    <div class="logos">${kunden.map((k) => { const d = M[`img/kunden/${k.file}.webp`]; return `<img src="${asset(`img/kunden/${k.file}.webp`)}" width="${d[0]}" height="${d[1]}" alt="${esc(k.name)}" loading="lazy">`; }).join('')}</div>
  </div>
</section>`;
}

function ctaSection(h = 'Seetal-Print – Ihre Druckerei für starke Auftritte.') {
  return `<section class="cta section on-dark" aria-labelledby="cta-h">
  <div class="cta__bg" data-parallax-bg>${pic('grafik/seetal-raster', '', { sizes: '100vw' })}</div>
  <div class="wrap">
    <div class="cta__box">
      <h2 class="h2" id="cta-h">${h}</h2>
      <p>Ob für ein konkretes Projekt oder eine erste Idee – wir freuen uns auf Ihre Anfrage! Unverbindlich, ehrlich beraten und auf Ihre Bedürfnisse zugeschnitten.</p>
      <div class="btn-row">
        <a class="btn" href="${P}kontakt/#angebot" data-magnetic>Angebot anfordern ${ico.arrow}</a>
        <a class="cta__phone" href="${firma.telHref}">${ico.phone}${firma.tel}</a>
      </div>
    </div>
  </div>
</section>`;
}

// ---------- Startseite ----------
function pageHome() {
  P = '';
  const passer = (t) => `<span class="sep sep--c" aria-hidden="true">${t}</span><span class="sep sep--m" aria-hidden="true">${t}</span><span class="sep sep--y" aria-hidden="true">${t}</span><span class="ink">${t}</span>`;
  const mItems = laufband.map((w) => `<span class="marquee__item">${w}${ico.reg}</span>`).join('');
  const cats = nav.filter((n) => n.subs).map((n) => `<li class="cat" data-c="${n.key}" data-img="${asset(`img/${n.rowImg}-800.webp`)}">
      <a href="${P}${n.href}">
        <span class="cat__chip" aria-hidden="true"></span>
        <span class="cat__name">${n.label}</span>
        <span class="cat__items">${n.items}</span>
        <span class="cat__more">Mehr erfahren ${ico.ne}</span>
        <span class="cat__thumb">${fig(n.rowImg, '', { sizes: '100vw', small: true })}</span>
      </a>
    </li>`).join('');
  const gal = galerie.map((g) => `<li class="hgal__item">${fig(g.img, g.alt, { zoom: true, small: true, sizes: '(min-width: 900px) 30vw, 80vw' })}<figcaption><span class="tag" data-c="${g.cat}">${g.catLabel}</span><b>${g.t}</b></figcaption></li>`).join('');

  const body = `
<section class="hero mat" aria-labelledby="hero-h">
  <div class="hero__ruler" aria-hidden="true"></div>
  <div class="wrap">
    <h1 class="hero__title display passer" id="hero-h" data-passer aria-label="Druckerei & Werbetechnik">
      <span class="line" style="position:relative;display:block">${passer('Druckerei &')}</span>
      <span class="line" style="position:relative;display:block">${passer('Werbetechnik')}</span>
    </h1>
    <div class="hero__grid">
      <div class="hero__copy">
        <p class="lead">Seetal-Print – Ihre Druckerei & Werbetechnik im Luzerner Seetal.</p>
        <div class="btn-row">
          <a class="btn" href="kontakt/#angebot" data-magnetic>Angebot anfordern ${ico.arrow}</a>
          <a class="btn btn--ghost" href="#druckprodukte" data-magnetic>Zu den Druckprodukten</a>
        </div>
        <ul class="hero__facts">
          <li>${ico.check}Über 10 Jahre Erfahrung und modernste Technik</li>
          <li>${ico.users}Für Unternehmen, Vereine und Privatpersonen</li>
          <li>${ico.pin}Persönlich vor Ort in Mosen LU</li>
        </ul>
      </div>
      <div class="hero__sheet" data-parallax="-0.06">
        <div class="sheet">
          <figure class="crop print is-hero">
            <div class="frame"><video autoplay muted loop playsinline preload="metadata" poster="${asset('img/home/video-poster-drucker-1600.webp')}" aria-label="Unser Grossformatdrucker druckt ein Werbesujet für Sodastream"><source src="${asset('video/drucker-sodastream.mp4')}" type="video/mp4"></video></div>
            <span class="head"></span>
          </figure>
          <div class="sheet__foot"><button class="vidtoggle" type="button" data-vidtoggle aria-label="Video pausieren">${ico.pause}<span>Live aus der Werkstatt</span></button><div class="colorbar" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div></div>
          <p class="sheet__tag">Gerade im Druck<small>Werbesujet für Sodastream</small></p>
        </div>
      </div>
    </div>
  </div>
</section>

<div class="marquee" aria-hidden="true"><div class="marquee__track" data-marquee><div class="marquee__group">${mItems}</div><div class="marquee__group">${mItems}</div></div></div>

<section class="section" id="druckprodukte" aria-labelledby="bieten-h">
  <div class="wrap">
    <div class="section-head section-head--split">
      <h2 class="h2" id="bieten-h">Was wir bieten</h2>
      <p class="lead">Hochwertige Werbetechnik und Drucklösungen für jedes Bedürfnis. Von Textildruck über Fahrzeugbeschriftung bis hin zu Visitenkarten – wir setzen Ihre Ideen professionell um.</p>
    </div>
    <ul class="cats" data-cats>${cats}</ul>
  </div>
</section>

<section class="section section--white" aria-labelledby="pers-h">
  <div class="wrap duo">
    <div class="stack">
      ${fig('ueber/jasmin-montage', 'Jasmin Fischbacher bringt mit dem Heissluftföhn eine Pferde-Beschriftung an einer Autotür an', { cls: 's1', sizes: '(min-width: 900px) 30vw, 64vw' }).replace('<figure', '<figure data-parallax="0.05"')}
      ${fig('ueber/jasmin-werkstatt', 'Jasmin Fischbacher in der Werkstatt vor Folienrollen in allen Farben', { cls: 's2', sizes: '(min-width: 900px) 28vw, 56vw' }).replace('<figure', '<figure data-parallax="-0.08"')}
      <p class="stack__note"><strong>Jasmin Fischbacher</strong>Inhaberin von Seetal-Print</p>
    </div>
    <div>
      <h2 class="h2" id="pers-h" style="margin-bottom:1.6rem">Persönlich, ehrlich, lösungsorientiert.</h2>
      <p class="quote-big">Bei Seetal-Print zählt Ehrlichkeit mehr als Verkaufszahlen. Ich liefere keine Standardprodukte, sondern finde die Lösung, die wirklich zu Ihnen passt.</p>
      <p class="muted">Qualität, Zuverlässigkeit und persönliche Beratung sind mein Versprechen – gestützt auf über 10 Jahre Erfahrung und modernste Technik.</p>
      <div class="btn-row" style="margin-top:2rem"><a class="btn btn--ink" href="ueber-uns/" data-magnetic>Mehr über uns</a></div>
    </div>
  </div>
</section>

<section class="hgal" data-pin aria-labelledby="gal-h">
  <div class="hgal__pin">
    <div class="wrap">
      <div class="section-head section-head--split" style="margin-bottom:1rem">
        <h2 class="h2" id="gal-h">Drucklösungen für alle Anliegen.</h2>
        <div><p class="lead" style="margin-bottom:1.2rem">Eine Auswahl unserer Arbeiten für Firmen, Vereine und Privatpersonen.</p><div class="hgal__ui"><div class="hgal__bar"><i></i></div></div></div>
      </div>
    </div>
    <ul class="hgal__track" style="list-style:none" data-hgal>${gal}</ul>
  </div>
</section>

${whySection()}
${stepsSection(schritteStart)}
${quotesSection()}
${logosBand()}
${ctaSection()}`;

  const jsonld = [{
    '@context': 'https://schema.org', '@type': 'LocalBusiness', name: 'Seetal-Print', alternateName: 'Seetal-Print Jasmin Fischbacher',
    description: 'Druckerei & Werbetechnik im Luzerner Seetal: Textildruck, Stickerei, Beschriftungen, Banner, Blachen und Aufkleber.',
    url: firma.url + '/', logo: firma.url + '/assets/img/logo/logo.svg', image: firma.url + '/assets/img/og-seetal-print.jpg',
    telephone: firma.tel, email: firma.mail, founder: { '@type': 'Person', name: firma.inhaberin },
    address: { '@type': 'PostalAddress', streetAddress: firma.strasse, postalCode: firma.plz, addressLocality: firma.ort, addressRegion: 'LU', addressCountry: 'CH' },
    areaServed: 'Luzerner Seetal', sameAs: Object.values(firma.social),
  }];
  return layout({ title: 'Seetal-Print | Top Druckerei & Werbetechnik für alle Anliegen', desc: 'Seetal-Print: Hochwertige Drucklösungen & Werbetechnik. Textildruck, Aufkleber, Beschriftungen, Banner, Blachen & Werbeartikel – jetzt Angebot einholen!', path: '', body, jsonld });
}

// ---------- Kategorie-Seiten ----------
function pageCategory(k) {
  P = '../';
  const n = nav.find((x) => x.key === k.nav);
  const heroMedia = k.hero.video
    ? `<figure class="crop print phero__img"><div class="frame"><video autoplay muted loop playsinline preload="metadata" poster="${asset(`img/${k.hero.img}-1600.webp`)}" aria-label="${esc(k.hero.alt)}"><source src="${asset(`video/${k.hero.video}.mp4`)}" type="video/mp4"></video></div><span class="head"></span></figure>`
    : fig(k.hero.img, k.hero.alt, { cls: 'phero__img', eager: true, sizes: '(min-width: 960px) 46vw, 100vw' });

  const methods = k.methods.map((m, i) => `<li class="method">
      <div class="method__art">${ART[k.methodsSet][m.art]}</div>
      <h3>${m.h}</h3><p>${m.p}</p>
      ${m.life ? `<div class="method__life"><div class="life" style="--a:${m.life[0]};--b:${m.life[1]}"><i></i></div><div class="life-scale"><span>0</span><span>5</span><span>10 Jahre</span></div><p class="life-label">Haltbarkeit: ${m.life[2]}</p></div>` : ''}
    </li>`).join('');

  const products = k.products.map((p, i) => {
    const s = n.subs.find((x) => x.id === p.id);
    return `<article class="product${i % 2 ? ' product--flip' : ''}" id="${p.id}" aria-labelledby="${p.id}-h">
    <div class="wrap product__grid">
      <div class="product__text">
        <span class="kicker">${n.label}</span>
        <h2 class="h2" id="${p.id}-h">${p.h}</h2>
        <p class="product__sub">${p.sub}</p>
        <p class="muted">${p.p}</p>
        <div class="btn-row"><a class="btn" href="${P}${s.old}/" data-magnetic>Mehr zu ${s.label} ${ico.arrow}</a><a class="btn btn--ghost" href="${P}kontakt/?thema=${encodeURIComponent(n.label)}#angebot" data-magnetic>Angebot anfordern</a></div>
      </div>
      <div class="mosaic">${p.imgs.slice(0, 5).map(([img, alt], j) => fig(img, alt, { zoom: true, small: j > 0, sizes: j === 0 ? '(min-width: 960px) 54vw, 100vw' : '(min-width: 960px) 27vw, 50vw' })).join('')}</div>
    </div>
  </article>`;
  }).join('');

  const faq = k.faq.map((f) => `<details><summary>${f.q}<span class="pm" aria-hidden="true"></span></summary><div class="faq__body">${f.a}</div></details>`).join('');
  const plain = (h) => h.replace(/<li[^>]*>/g, '• ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

  const body = `
<section class="phero mat" aria-labelledby="ph-h">
  <span class="phero__band" aria-hidden="true"></span>
  <div class="wrap phero__grid">
    <div>
      <ol class="crumbs" aria-label="Brotkrumen"><li><a href="${home()}">Start</a></li><li aria-current="page">${n.label}</li></ol>
      <h1 id="ph-h">${k.h1.replace(' & ', ' &\u00a0')}</h1>
      <p class="lead">${k.lead}</p>
      <div class="btn-row">
        <a class="btn" href="${P}kontakt/?thema=${encodeURIComponent(n.label)}#angebot" data-magnetic>Angebot anfordern ${ico.arrow}</a>
        <a class="btn btn--ghost" href="#produkte" data-magnetic>Zu den Druckprodukten</a>
      </div>
    </div>
    <div data-parallax="-0.05">${heroMedia}</div>
  </div>
</section>

<nav class="subnav" aria-label="Auf dieser Seite"><div class="wrap"><ul>${k.products.map((p) => `<li><a href="#${p.id}" data-spy>${nav.find((x) => x.key === k.nav).subs.find((s) => s.id === p.id).label}</a></li>`).join('')}<li><a href="#verfahren" data-spy>${k.methodsTitle.replace('Unsere ', '')}</a></li><li><a href="#faq" data-spy>FAQ</a></li></ul></div></nav>

<section class="section" aria-labelledby="intro-h">
  <div class="wrap intro">
    <div><span class="kicker">${n.label}</span><h2 class="h2" id="intro-h">${k.intro.h2}</h2></div>
    <div><h3 style="margin-bottom:1.2rem">${k.intro.h3}</h3><p class="muted">${k.intro.p}</p></div>
  </div>
</section>

<div class="wrap" style="margin-bottom:var(--section)">${fig(k.band.img, k.band.alt, { cls: 'band', sizes: '100vw' }).replace('class="frame frame--inner"', 'class="frame frame--inner" style="aspect-ratio:21/8"')}</div>

<section class="section mat--dark on-dark" id="verfahren" aria-labelledby="verf-h">
  <div class="wrap">
    ${head2(k.methodsTitle).replace('<h2 class="h2">', '<h2 class="h2" id="verf-h">')}
    <ul class="methods ${k.methodsClass}" style="list-style:none">${methods}</ul>
  </div>
</section>

<section id="produkte" aria-labelledby="prod-h" style="padding-top:var(--section)">
  <div class="wrap">${head2(k.productsTitle, k.productsSub).replace('<h2 class="h2">', '<h2 class="h2" id="prod-h">')}</div>
  ${products}
</section>

${stepsSection(k.steps)}

<section class="section section--white" id="faq" aria-labelledby="faq-h">
  <div class="wrap">
    ${head2('Häufige Fragen').replace('<h2 class="h2">', '<h2 class="h2" id="faq-h">')}
    <div class="faq">${faq}</div>
  </div>
</section>

${ctaSection()}`;

  const jsonld = [
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: k.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Start', item: firma.url + '/' }, { '@type': 'ListItem', position: 2, name: n.label, item: `${firma.url}/${k.slug}/` }] },
  ];
  return layout({ title: k.seoTitle, desc: k.seoDesc, path: `${k.slug}/`, cat: k.cat, active: k.nav, body, jsonld });
}

// ---------- Produkt-Unterseiten (z. B. /textildruck/t-shirt-druck/) ----------
function pageSub(k, p) {
  P = '../../';
  const n = nav.find((x) => x.key === k.nav);
  const s = n.subs.find((x) => x.id === p.id);
  const u = unterseiten[p.id];
  SUB = p.id;
  const thema = `${P}kontakt/?thema=${encodeURIComponent(n.label)}#angebot`;
  const works = [...p.imgs.slice(1), ...u.more];
  const siblings = n.subs.filter((x) => x.id !== p.id).map((x) => {
    const sp = k.products.find((q) => q.id === x.id);
    return `<li><a class="sib" href="${P}${x.old}/"><span class="sib__img">${pic(sp.imgs[0][0], '', { sizes: '(min-width: 900px) 20vw, 45vw' })}</span><span class="sib__txt"><b>${x.label}</b><span>${x.note}</span></span>${ico.arrow}</a></li>`;
  }).join('');

  const body = `
<section class="phero mat" aria-labelledby="ph-h">
  <span class="phero__band" aria-hidden="true"></span>
  <div class="wrap phero__grid">
    <div>
      <ol class="crumbs" aria-label="Brotkrumen"><li><a href="${home()}">Start</a></li><li><a href="${P}${n.href}">${n.label}</a></li><li aria-current="page">${s.label}</li></ol>
      <h1 id="ph-h">${p.h.replace(' & ', ' & ')}</h1>
      <p class="lead">${p.sub}</p>
      <p class="muted" style="max-width:36em">${p.p}</p>
      <div class="btn-row" style="margin-top:2rem">
        <a class="btn" href="${thema}" data-magnetic>Angebot anfordern ${ico.arrow}</a>
        <a class="btn btn--ghost" href="#arbeiten" data-magnetic>Beispielarbeiten ansehen</a>
      </div>
    </div>
    <div data-parallax="-0.05">${fig(p.imgs[0][0], p.imgs[0][1], { cls: 'phero__img', eager: true, zoom: true, sizes: '(min-width: 960px) 46vw, 100vw' })}</div>
  </div>
</section>

${stepsSection(u.steps, `${u.bestellen} So einfach geht’s`, 'Vom ersten Gespräch bis zur Übergabe – persönlich begleitet.')}

${p.staffel ? `<section class="section section--tight mat--dark on-dark staffel-band" aria-labelledby="staffel-h">
  <div class="wrap staffel-band__grid">
    <h2 class="h2" id="staffel-h">${p.staffel.h.replace('-Staffelpreise', ' – Staffelpreise')}</h2>
    <div><p class="lead">${p.staffel.p}</p><div class="btn-row"><a class="btn" href="${thema}" data-magnetic>Preis anfragen ${ico.arrow}</a></div></div>
  </div>
</section>` : ''}

<section class="section" id="arbeiten" aria-labelledby="arb-h">
  <div class="wrap">
    ${head2('Unsere Arbeiten', 'Beispielarbeiten von Kunden – zum Vergrössern auf ein Bild klicken.', { split: true }).replace('<h2 class="h2">', '<h2 class="h2" id="arb-h">')}
    <div class="works">${works.map(([img, alt]) => fig(img, alt, { zoom: true, small: true, sizes: '(min-width: 1100px) 30vw, (min-width: 640px) 45vw, 100vw' })).join('')}</div>
  </div>
</section>

<section class="section section--paper2" aria-labelledby="sib-h">
  <div class="wrap">
    ${head2(`Mehr aus ${n.label}`, '').replace('<h2 class="h2">', '<h2 class="h2" id="sib-h">')}
    <ul class="sibs">${siblings}<li><a class="sib sib--all" href="${P}${n.href}#verfahren"><span class="sib__txt"><b>${k.methodsTitle} & häufige Fragen</b><span>Alles zu ${n.label} auf einer Seite</span></span>${ico.arrow}</a></li></ul>
  </div>
</section>

${ctaSection()}`;

  const jsonld = [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Start', item: firma.url + '/' }, { '@type': 'ListItem', position: 2, name: n.label, item: `${firma.url}/${k.slug}/` }, { '@type': 'ListItem', position: 3, name: s.label, item: `${firma.url}/${s.old}/` }] },
    { '@context': 'https://schema.org', '@type': 'Service', name: p.h, description: p.p, areaServed: 'Luzerner Seetal', provider: { '@type': 'LocalBusiness', name: 'Seetal-Print', url: firma.url + '/' } },
  ];
  const html = layout({ title: u.seoTitle, desc: u.seoDesc, path: `${s.old}/`, cat: k.cat, active: k.nav, body, jsonld });
  SUB = '';
  return html;
}

// ---------- Über uns ----------
function pageAbout() {
  P = '../';
  const body = `
<section class="phero mat" aria-labelledby="ph-h">
  <div class="wrap phero__grid">
    <div>
      <ol class="crumbs" aria-label="Brotkrumen"><li><a href="${home()}">Start</a></li><li aria-current="page">Über uns</li></ol>
      <h1 id="ph-h">Über uns – Seetal-Print</h1>
      <p class="lead">Persönlich, ehrlich, lösungsorientiert: Seetal-Print ist Ihr Partner für Beschriftungen, Textildruck und Werbetechnik im Seetal.</p>
      <p class="muted" style="max-width:38em">Bei Seetal-Print zählt Ehrlichkeit mehr als Verkaufszahlen. Ich liefere keine Standardprodukte, sondern finde die Lösung, die wirklich zu Ihnen passt. Qualität, Zuverlässigkeit und persönliche Beratung sind mein Versprechen – gestützt auf über 10 Jahre Erfahrung und modernste Technik.</p>
      <div class="btn-row" style="margin-top:2rem"><a class="btn" href="${P}kontakt/#angebot" data-magnetic>Angebot anfordern ${ico.arrow}</a><a class="btn btn--ghost" href="#werte" data-magnetic>Unsere Werte</a></div>
    </div>
    <div data-parallax="-0.05">${fig('ueber/jasmin-werkstatt', 'Jasmin Fischbacher in ihrer Werkstatt vor Folienrollen in allen Farben', { cls: 'portrait', eager: true, sizes: '(min-width: 960px) 46vw, 100vw', caption: '<figcaption><b>Jasmin Fischbacher</b>Inhaberin von Seetal-Print</figcaption>' })}</div>
  </div>
</section>

<section class="section" id="werte" aria-labelledby="werte-h">
  <div class="wrap">
    ${head2('Unsere Werte', 'Woran Sie uns messen dürfen – bei jedem Auftrag, ob ein einzelnes T-Shirt oder eine ganze Fahrzeugflotte.', { split: true }).replace('<h2 class="h2">', '<h2 class="h2" id="werte-h">')}
    <ul class="values">${werteListe.map((w, i) => `<li>${werteIco[w.icon]}<h3>${w.h}</h3><p>${w.p}</p></li>`).join('')}</ul>
  </div>
</section>

<section class="section vision on-dark" aria-labelledby="vision-h">
  <div class="vision__img" data-parallax-bg>${pic('grafik/seetal-raster', 'Der See im Seetal bei Abendstimmung, als Rasterdruck in Grün', { sizes: '100vw' })}</div>
  <div class="wrap">
    <div class="vision__box">
      <h2 class="h2" id="vision-h" style="margin-bottom:1.2rem">Unsere Vision</h2>
      <p style="margin:0;font-size:var(--fs-l)">Wir möchten als zuverlässiger Anbieter für Textildruck, Beschriftungen und Werbetechnik im Seetal etabliert sein. Für Vereine, KMU und Einzelpersonen, die Wert auf Qualität, Ehrlichkeit und kompetente Beratung legen.</p>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="werk-h">
  <div class="wrap duo duo--flip">
    <div class="stack">
      ${fig('ueber/jasmin-montage', 'Jasmin Fischbacher bringt eine Pferde-Beschriftung an einer Autotür an', { cls: 's1', sizes: '(min-width: 900px) 30vw, 64vw' }).replace('<figure', '<figure data-parallax="0.05"')}
      ${fig('ueber/team-hoodies', 'Zwei Personen in Hoodies mit Rückendruck vor dem Seetal-Print-Banner', { cls: 's2', sizes: '(min-width: 900px) 28vw, 56vw' }).replace('<figure', '<figure data-parallax="-0.08"').replace('class="frame frame--inner"', 'class="frame frame--inner" style="aspect-ratio:4/5"')}
    </div>
    <div>
      <h2 class="h2" id="werk-h" style="margin-bottom:1.4rem">Aus der Werkstatt in Mosen</h2>
      <p class="lead">Vom Entwurf über den Druck bis zur Montage bei Ihnen vor Ort: Bei Seetal-Print haben Sie eine Ansprechperson, die Ihr Projekt von Anfang bis Ende begleitet.</p>
      <div class="btn-row" style="margin-top:1.6rem"><a class="btn btn--ink" href="${P}kontakt/" data-magnetic>Kontakt aufnehmen</a></div>
    </div>
  </div>
</section>

${whySection()}
${quotesSection()}
${logosBand()}
${ctaSection()}`;
  return layout({ title: 'Über Seetal-Print – Ihre Werbetechnik aus dem Luzerner Seetal', desc: 'Ehrlich, regional & professionell: Seetal-Print steht für Qualität, Zuverlässigkeit und individuelle Beratung. Für Vereine, KMU & Einzelpersonen.', path: 'ueber-uns/', active: 'ueber', body });
}

// ---------- Kontakt ----------
function pageContact() {
  P = '../';
  const themen = [['textil', 'Textildruck'], ['beschriftung', 'Beschriftungen'], ['banner', 'Banner / Blachen'], ['aufkleber', 'Aufkleber'], ['', 'Etwas anderes']];
  const cc = { textil: 'var(--magenta)', beschriftung: 'var(--cyan)', banner: 'var(--yellow)', aufkleber: 'var(--green)', '': 'var(--ink)' };
  const body = `
<section class="phero mat" aria-labelledby="ph-h">
  <div class="wrap phero__grid" style="align-items:start">
    <div>
      <ol class="crumbs" aria-label="Brotkrumen"><li><a href="${home()}">Start</a></li><li aria-current="page">Kontakt</li></ol>
      <h1 id="ph-h">Kontakt</h1>
      <p class="lead">Ob für ein konkretes Projekt oder eine erste Idee – wir freuen uns auf Ihre Anfrage!</p>
      <p class="muted" style="max-width:36em">Rufen Sie an, schreiben Sie eine E-Mail oder nutzen Sie unser Formular – wir melden uns schnellstmöglich bei Ihnen. Gerne beraten wir Sie individuell zu Beschriftungen, Textildruck, Autobeschriftung, Schaufensterdesign oder Werbetechnik-Lösungen für Ihr Projekt.</p>
      <ul class="channels">
        <li class="channel"><a href="${firma.telHref}"><span class="ico">${ico.phone}</span><span><small>Telefon</small><b>${firma.tel}</b></span>${ico.arrow.replace('<svg class=""', '<svg class="go"')}</a></li>
        <li class="channel"><a href="mailto:${firma.mail}"><span class="ico">${ico.mail}</span><span><small>E-Mail</small><b>${firma.mail}</b></span>${ico.arrow.replace('<svg class=""', '<svg class="go"')}</a></li>
        <li class="channel"><a href="${firma.maps}" rel="noopener" target="_blank"><span class="ico">${ico.pin}</span><span><small>Adresse · Route planen</small><b>${firma.strasse}, ${firma.plz} ${firma.ort}</b></span>${ico.ne.replace('<svg class=""', '<svg class="go"')}</a></li>
      </ul>
    </div>
    <div id="angebot" style="scroll-margin-top:calc(var(--hdr-h) + 20px)">
      <form class="form" data-form novalidate data-endpoint="${firma.formular.key ? firma.formular.endpoint : ''}" data-key="${firma.formular.key}" data-mail="${firma.mail}">
        <div>
          <h2 class="h3" style="margin-bottom:.6rem">Angebot anfordern</h2>
          <p class="muted" style="font-size:var(--fs-s);margin:0">Fordern Sie ganz einfach ein individuelles Angebot an – unverbindlich und auf Ihre Bedürfnisse zugeschnitten. Beschreiben Sie kurz Ihr Vorhaben. Wir prüfen die Machbarkeit, beraten Sie ehrlich und finden gemeinsam die passende Lösung.</p>
        </div>
        <fieldset class="field chips">
          <legend>Worum geht es?</legend>
          ${themen.map(([k, l]) => `<label style="--c:${cc[k]}"><input type="checkbox" name="thema" value="${l}"><span>${l}</span></label>`).join('')}
        </fieldset>
        <div class="field"><label for="f-firma">Unternehmen <span>(optional)</span></label><input id="f-firma" name="unternehmen" autocomplete="organization"></div>
        <div class="form__row form__row--2">
          <div class="field"><label for="f-vor">Vorname</label><input id="f-vor" name="vorname" autocomplete="given-name" required><span class="field__err" aria-live="polite"></span></div>
          <div class="field"><label for="f-nach">Nachname</label><input id="f-nach" name="nachname" autocomplete="family-name" required><span class="field__err" aria-live="polite"></span></div>
        </div>
        <div class="field"><label for="f-adr">Adresse <span>(optional)</span></label><input id="f-adr" name="adresse" autocomplete="street-address"></div>
        <div class="form__row form__row--2">
          <div class="field"><label for="f-mail">E-Mail-Adresse</label><input id="f-mail" name="email" type="email" autocomplete="email" required><span class="field__err" aria-live="polite"></span></div>
          <div class="field"><label for="f-tel">Telefonnummer <span>(optional)</span></label><input id="f-tel" name="telefon" type="tel" autocomplete="tel"></div>
        </div>
        <div class="field"><label for="f-msg">Ihr Vorhaben</label><textarea id="f-msg" name="nachricht" required placeholder="z. B. 30 Hoodies mit Vereinslogo auf dem Rücken, Lieferung bis Ende März"></textarea><span class="field__err" aria-live="polite"></span></div>
        <label class="check field"><input type="checkbox" name="agb" required><span>Ich akzeptiere die <a href="${P}agbs/">AGB's</a> und <a href="${P}datenschutz/">Datenschutzbestimmungen</a>.</span></label>
        <span class="field__err" data-agb-err aria-live="polite"></span>
        <input class="hp" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true">
        <div class="btn-row"><button class="btn" type="submit" data-magnetic><span data-btn-label>Anfrage senden</span> ${ico.arrow}</button></div>
        <p class="form__note">${firma.formular.key
          ? `Ihre Anfrage wird direkt an ${firma.mail} gesendet (über den Formular-Dienst Web3Forms, siehe <a href="${P}datenschutz/">Datenschutz</a>). Logos oder Dateien schicken Sie uns danach einfach per E-Mail.`
          : 'Beim Senden öffnet sich Ihr E-Mail-Programm mit der fertigen Anfrage. Dateien wie Logos können Sie dort direkt anhängen.'}</p>
        <p class="form__ok" role="status" tabindex="-1"></p>
      </form>
    </div>
  </div>
</section>
${logosBand()}`;
  return layout({ title: 'Kontakt & Angebot anfordern | Seetal-Print', desc: 'Jetzt unverbindlich Kontakt aufnehmen und individuelles Angebot für Beschriftung, Textildruck oder Werbetechnik einholen. Persönlich, schnell & ehrlich.', path: 'kontakt/', active: 'kontakt', body });
}

// ---------- Rechtliches ----------
function pageLegal(slug, h1, title, desc, file, note = '') {
  P = '../';
  const html = readFileSync(join(ROOT, 'recht', file), 'utf8').replace(/ß/g, 'ss')
    .replaceAll('{{FORMULAR}}', firma.formular.name)
    .replaceAll('{{FORMULAR_ORT}}', firma.formular.ort)
    .replaceAll('{{FORMULAR_DS}}', firma.formular.datenschutz)
    .replaceAll('{{HOSTING}}', firma.hosting ? ` (${firma.hosting})` : '');
  const body = `<section class="legal section mat"><div class="wrap"><ol class="crumbs" aria-label="Brotkrumen"><li><a href="${home()}">Start</a></li><li aria-current="page">${h1}</li></ol><h1>${h1}</h1>${note}<div class="prose">${html}</div></div></section>`;
  return layout({ title, desc, path: `${slug}/`, body });
}

function page404() {
  P = '/';
  const body = `<section class="nf mat"><div class="wrap"><p class="kicker">Fehler 404</p><h1 class="h2" style="margin-bottom:1.2rem">Diese Seite gibt es nicht (mehr).</h1><p class="lead" style="margin-bottom:2rem">Vielleicht wurde sie verschoben. Über die Startseite finden Sie alle Druckprodukte wieder.</p><div class="btn-row"><a class="btn" href="/" data-magnetic>Zur Startseite</a><a class="btn btn--ghost" href="/kontakt/" data-magnetic>Kontakt</a></div></div></section>`;
  return layout({ title: 'Seite nicht gefunden | Seetal-Print', desc: 'Diese Seite wurde nicht gefunden.', path: '404.html', body, robots: 'noindex' });
}

// Weiterleitung (z. B. die alte Cookie-Seite → Datenschutz)
function redirect(target) {
  return `<!DOCTYPE html><html lang="de-CH"><head><meta charset="utf-8"><title>Weiterleitung …</title><meta name="robots" content="noindex"><link rel="canonical" href="${firma.url}/${target.replace('../', '')}"><meta http-equiv="refresh" content="0; url=${target}"><script>location.replace(${JSON.stringify(target)})</script></head><body><p><a href="${target}">Weiter zur Seite</a></p></body></html>`;
}

// ---------- Schreiben ----------
// Weiche Trennstellen in langen Wörtern: Sie erscheinen nur, wenn das Wort auf schmalen Bildschirmen umbrechen muss.
const TRENN = ['Beschriftungs|lösungen', 'Schaufenster|beschriftung', 'Flotten|beschriftung', 'Boots|beschriftung', 'Auto|beschriftung',
  'Fahrzeug|beschriftung', 'Vereins|bekleidung', 'Baustellen|banner', 'Bauzaun|banner', 'Vereins|banner', 'Werbe|banner', 'Arbeits|kleider',
  'Druck|produkten', 'Druck|verfahren', 'Werbe|technik', 'Aufkleber|lösungen', 'Textildruck|lösungen', 'Banner|lösungen', 'Logo|aufkleber',
  'Auto|aufkleber', 'Kunden|zentrierung', 'Staffel|preise', 'Beispiel|arbeiten', 'Fahrzeug|flotte'];
function trenne(html) {
  const i = html.indexOf('<body');
  if (i < 0) return html;
  const body = html.slice(i).replace(/(<script[\s\S]*?<\/script>)|>([^<]+)</g, (m, script, text) => {
    if (script) return script;
    let t = text;
    for (const w of TRENN) t = t.split(w.replace('|', '')).join(w.replace('|', '&shy;'));
    return `>${t}<`;
  });
  return html.slice(0, i) + body;
}
function write(rel, html) {
  const f = join(OUT, rel);
  mkdirSync(dirname(f), { recursive: true });
  html = html.replace(/ß/g, 'ss');
  if (rel.endsWith('.html')) html = trenne(html);
  writeFileSync(f, html, 'utf8');
  console.log('✓', rel);
}

write('index.html', pageHome());
for (const k of Object.values(kategorien)) write(`${k.slug}/index.html`, pageCategory(k));
write('ueber-uns/index.html', pageAbout());
write('kontakt/index.html', pageContact());
write('impressum/index.html', pageLegal('impressum', 'Impressum', 'Impressum | Seetal-Print', 'Inhaberin und Betreiberin dieser Webseiten ist Seetal-Print Jasmin Fischbacher, Seematte 2a in 6295 Mosen.', 'impressum.html'));
write('datenschutz/index.html', pageLegal('datenschutz', 'Datenschutz', 'Datenschutz | Seetal-Print', 'Datenschutzerklärung von Seetal-Print Jasmin Fischbacher, Mosen.', 'datenschutz.html'));
write('agbs/index.html', pageLegal('agbs', 'AGB\'s', 'Allgemeine Geschäftsbedingungen | Seetal-Print', 'Allgemeine Geschäftsbedingungen (AGB) von Seetal-Print Jasmin Fischbacher.', 'agbs.html'));
write('404.html', page404());
const subUrls = [];
for (const k of Object.values(kategorien)) {
  const n = nav.find((x) => x.key === k.nav);
  for (const p of k.products) {
    const s = n.subs.find((x) => x.id === p.id);
    write(`${s.old}/index.html`, pageSub(k, p));
    subUrls.push(`${s.old}/`);
  }
}
write('cookies/index.html', redirect('../datenschutz/'));

// Sitemap, robots, Manifest
const urls = ['', ...Object.values(kategorien).flatMap((k) => [k.slug + '/', ...subUrls.filter((u) => u.startsWith(k.slug + '/'))]), 'ueber-uns/', 'kontakt/', 'impressum/', 'datenschutz/', 'agbs/'];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${firma.url}/${u}</loc></url>`).join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${firma.url}/sitemap.xml\n`);
write('site.webmanifest', JSON.stringify({ name: 'Seetal-Print', short_name: 'Seetal-Print', start_url: '/', display: 'standalone', background_color: '#f3f5f1', theme_color: '#0f2a30', icons: [{ src: '/assets/icons/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/assets/icons/icon-512.png', sizes: '512x512', type: 'image/png' }] }, null, 2));
write('.htaccess', `ErrorDocument 404 /404.html\nAddType image/webp .webp\nAddType font/woff2 .woff2\n<IfModule mod_expires.c>\n  ExpiresActive On\n  ExpiresByType image/webp "access plus 1 year"\n  ExpiresByType font/woff2 "access plus 1 year"\n  ExpiresByType text/css "access plus 1 month"\n  ExpiresByType application/javascript "access plus 1 month"\n</IfModule>\n`);
