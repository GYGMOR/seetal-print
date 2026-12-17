// Eigene Vektor-Grafiken (Icons, Verfahrens-Skizzen, Schritt-Illustrationen).
// Alle Linien in currentColor (Tinte); .a = Fläche in Akzentfarbe, .s = Linie in Akzentfarbe, .w = weisse Fläche.

const svg = (vb, body, cls = '', extra = '') =>
  `<svg class="${cls}" viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"${extra}>${body}</svg>`;

export const ico = {
  arrow: svg('0 0 24 24', '<path d="M4 12h15M13 6l6 6-6 6"/>'),
  ne: svg('0 0 24 24', '<path d="M7 17 17 7M8 7h9v9"/>'),
  chev: svg('0 0 24 24', '<path d="m6 9 6 6 6-6"/>', '', ' stroke-width="2.5"'),
  up: svg('0 0 24 24', '<path d="M12 19V5M6 11l6-6 6 6"/>'),
  phone: svg('0 0 24 24', '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'),
  mail: svg('0 0 24 24', '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
  pin: svg('0 0 24 24', '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
  check: svg('0 0 24 24', '<path d="m5 12.5 4.5 4.5L19 7.5"/>', '', ' stroke-width="2.6"'),
  users: svg('0 0 24 24', '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>'),
  clock: svg('0 0 24 24', '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  instagram: svg('0 0 24 24', '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>'),
  facebook: svg('0 0 24 24', '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>'),
  linkedin: svg('0 0 24 24', '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V17M8 7.2v.1M12 17v-6.5M12 13.5a2.5 2.5 0 0 1 5 0V17"/>'),
  close: svg('0 0 24 24', '<path d="M6 6l12 12M18 6 6 18"/>', '', ' stroke-width="2.5"'),
  prev: svg('0 0 24 24', '<path d="M15 5l-7 7 7 7"/>', '', ' stroke-width="2.5"'),
  next: svg('0 0 24 24', '<path d="m9 5 7 7-7 7"/>', '', ' stroke-width="2.5"'),
  play: svg('0 0 24 24', '<path d="M8 5v14l11-7z" fill="currentColor"/>'),
  pause: svg('0 0 24 24', '<path d="M8 5v14M16 5v14"/>', '', ' stroke-width="3"'),
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m12 2.8 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z"/></svg>',
  quote: '<svg class="q" viewBox="0 0 46 36" aria-hidden="true"><path fill="currentColor" d="M0 36V22C0 9.6 6.4 2.3 19 0l2 5c-6.4 1.9-9.6 5.5-9.8 11H19v20zm26 0V22C26 9.6 32.4 2.3 45 0l2 5c-6.4 1.9-9.6 5.5-9.8 11H45v20z"/></svg>',
  reg: svg('0 0 32 32', '<circle cx="16" cy="16" r="9"/><circle cx="16" cy="16" r="3.6" fill="currentColor" stroke="none"/><path d="M16 1v30M1 16h30"/>', 'regmark'),
};

export const bigReg = svg('0 0 200 200', '<circle cx="100" cy="100" r="62"/><circle cx="100" cy="100" r="34"/><circle cx="100" cy="100" r="14" fill="currentColor" stroke="none"/><path d="M100 0v200M0 100h200"/>', 'bigmark', ' stroke-width="1.2" data-spin');

// Warum Seetal-Print
export const why = {
  drucker: svg('0 0 56 56', '<rect x="4" y="15" width="48" height="16" rx="3"/><path d="M11 31v15h34V31M17 37h22M17 41h14M11 15V8h22v7"/><circle cx="44" cy="23" r="2" fill="currentColor"/>', 'ico'),
  schnell: svg('0 0 56 56', '<circle cx="28" cy="31" r="18"/><path d="M28 31V20M28 31l7 5M22 6h12M28 6v7M44 13l3-3"/>', 'ico'),
  material: svg('0 0 56 56', '<ellipse cx="14" cy="21" rx="7" ry="13"/><ellipse cx="14" cy="21" rx="2.4" ry="4.5"/><path d="M14 8h26a7 13 0 0 1 0 26H14"/><path d="M40 34v14H20"/>', 'ico'),
  beratung: svg('0 0 56 56', '<path d="M7 9h25a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H18l-8 7v-7H7a4 4 0 0 1-4-4V13a4 4 0 0 1 4-4z"/><path d="M41 20h8a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4h-2v6l-7-6H28a4 4 0 0 1-4-4v-3"/>', 'ico'),
};

// Werte (Über uns)
export const werte = {
  qualitaet: svg('0 0 48 48', '<circle cx="24" cy="19" r="12"/><path d="m24 12.5 2.1 4.3 4.7.6-3.4 3.3.8 4.6-4.2-2.2-4.2 2.2.8-4.6-3.4-3.3 4.7-.6z"/><path d="M16.5 28.5 12.5 43l6-2.8L23 45l2.2-8.5M31.5 28.5 35.5 43l-6-2.8L25 45"/>', 'ico'),
  ehrlichkeit: svg('0 0 48 48', '<path d="M24 6v36M14 42h20M7 13h34"/><path d="M7 13 2 26h10zM41 13l-5 13h10z"/><path d="M2 26a5 4 0 0 0 10 0M36 26a5 4 0 0 0 10 0"/>', 'ico'),
  zuverlaessigkeit: svg('0 0 48 48', '<rect x="6" y="9" width="36" height="33" rx="4"/><path d="M6 18h36M15 5v8M33 5v8"/><path d="m16 30 5 5 11-11"/>', 'ico'),
  weiterbildung: svg('0 0 48 48', '<path d="M24 13c-6-4-14-4-20-2v28c6-2 14-2 20 2 6-4 14-4 20-2V11c-6-2-14-2-20 2zM24 13v28"/>', 'ico'),
  kunden: svg('0 0 48 48', '<circle cx="24" cy="24" r="18"/><circle cx="24" cy="24" r="11"/><circle cx="24" cy="24" r="4" fill="currentColor"/><path d="m31 17 9-9M36 8h4v4"/>', 'ico'),
};

// Schritte "So einfach geht's"
const shirt = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" class="w" d="M10 6 20 0h20l10 6 10 12-8 6-6-5v38H14V19l-6 5-8-6z"/><path transform="translate(${x} ${y}) scale(${s})" d="M20 0q10 8 20 0"/>`;
export const steps = {
  kontakt: svg('0 0 160 128', `
    <rect x="14" y="40" width="74" height="52" rx="5" class="w"/><path d="m14 45 37 27 37-27"/>
    <path class="a" d="M96 14h46a8 8 0 0 1 8 8v24a8 8 0 0 1-8 8h-24l-13 11V54h-9a8 8 0 0 1-8-8V22a8 8 0 0 1 8-8z"/>
    <circle cx="106" cy="34" r="2.6" fill="currentColor"/><circle cx="119" cy="34" r="2.6" fill="currentColor"/><circle cx="132" cy="34" r="2.6" fill="currentColor"/>
    <rect x="104" y="70" width="32" height="50" rx="6" class="w"/><path d="M115 77h10"/><circle cx="120" cy="112" r="2.2"/>`),
  gzd: svg('0 0 160 128', `
    <rect x="22" y="14" width="86" height="100" rx="2" class="w"/>
    <path d="M22 6v4M14 14h4M108 6v4M112 14h4M22 118v4M14 114h4M108 118v4M112 114h4" stroke-width="1.5"/>
    ${shirt(35, 28, 1)}
    <path class="a" d="M58 44l2.6 5.2 5.7.8-4.1 4 1 5.7-5.2-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z" stroke="none"/>
    <rect x="30" y="100" width="12" height="6" fill="#1c8db0" stroke="none"/><rect x="44" y="100" width="12" height="6" fill="#d6336c" stroke="none"/><rect x="58" y="100" width="12" height="6" fill="#f5c518" stroke="none"/><rect x="72" y="100" width="12" height="6" fill="currentColor" stroke="none"/>
    <g transform="rotate(-14 118 84)"><circle cx="118" cy="84" r="27" class="s w" stroke-width="3"/><circle cx="118" cy="84" r="21" class="s" stroke-width="1.5"/>
    <text x="118" y="81" text-anchor="middle" class="ta" stroke="none" font-size="10.5" font-weight="800" style="font-stretch:110%">Gut zum</text>
    <text x="118" y="94" text-anchor="middle" class="ta" stroke="none" font-size="10.5" font-weight="800" style="font-stretch:110%">Druck</text></g>`),
  paket: svg('0 0 160 128', `
    <path class="w" d="M28 50 80 28l52 22v46l-52 22-52-22z"/><path d="M28 50l52 22 52-22M80 72v46"/>
    <path class="s" d="M54 39l52 22v14" stroke-width="7" stroke-linecap="butt"/>
    <circle class="a" cx="128" cy="30" r="16" stroke="none"/><path d="m120 30 6 6 10-11" stroke="#fff" stroke-width="3"/>`),
  montage: svg('0 0 160 128', `
    <path class="w" d="M12 34c0-8 6-12 14-12h96c10 0 26 10 26 26v56H12z"/><path d="M12 76h136M100 22v54"/><circle cx="118" cy="90" r="5"/>
    <path class="a" stroke="none" d="M24 36h52v12H24zM24 54h34v8H24z"/>
    <path d="M78 34h0" />
    <g transform="rotate(-28 92 54)"><rect x="66" y="44" width="54" height="18" rx="4" class="a"/><rect x="66" y="58" width="54" height="5" rx="1.5" fill="currentColor"/></g>
    <path d="M118 34c6 2 9 5 10 10M124 26c8 3 12 8 13 15" stroke-width="1.5"/>`),
};

// Verfahrens-Skizzen (Textildruck)
const tee = (x, y) => `<path class="w" transform="translate(${x} ${y})" d="M10 6 20 0h20l10 6 10 12-8 6-6-5v38H14V19l-6 5-8-6z"/><path transform="translate(${x} ${y})" d="M20 0q10 8 20 0"/>`;
const arrowR = (x, y) => `<path d="M${x} ${y}h18m-6-6 6 6-6 6"/>`;
export const verfahren = {
  flex: svg('0 0 200 110', `
    <rect x="10" y="22" width="76" height="68" rx="3" class="w"/>
    <path class="a" d="M48 36l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z"/>
    <path d="M48 36l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z" stroke-dasharray="3 3" transform="translate(4 -3)" stroke-width="1.4"/>
    <path d="M64 26l10-16 4 2.6-8 17z" class="w"/>
    ${arrowR(94, 56)}
    <rect x="128" y="10" width="64" height="9" rx="2" class="w"/><path d="M140 6q3-3 0-6M160 6q3-3 0-6M180 6q3-3 0-6" stroke-width="1.5"/>
    ${tee(130, 30)}
    <path class="a" stroke="none" d="M160 46l3 6 6.5.9-4.7 4.5 1.1 6.5-5.9-3-5.8 3 1.1-6.5-4.7-4.5 6.5-.9z"/>`),
  sieb: svg('0 0 200 110', `
    <rect x="12" y="34" width="10" height="14" class="w"/><rect x="178" y="34" width="10" height="14" class="w"/>
    <path d="M22 44h156" stroke-dasharray="2 3" stroke-width="1.4"/>
    <path d="M38 44h22M84 44h14M136 44h18" stroke-width="5" stroke-linecap="butt"/>
    <path class="a" stroke="none" d="M94 43c2-9 12-9 14 0z"/>
    <rect x="104" y="2" width="26" height="9" rx="2" class="w"/><path d="M117 11l-7 31" stroke-width="5"/>
    <path d="M70 22H44m6-6-6 6 6 6"/>
    <rect x="12" y="70" width="176" height="12" rx="2" class="w"/>
    <path class="s" d="M114 67h22M154 67h24" stroke-width="5" stroke-linecap="butt"/>
    <path d="M30 94h140" stroke-dasharray="1 6" stroke-width="1.5"/>`),
  dtf: svg('0 0 200 110', `
    <rect x="18" y="6" width="30" height="11" rx="2" class="w"/><path d="M26 20v5M33 20v5M40 20v5" stroke-width="1.5"/>
    <rect x="10" y="30" width="76" height="66" rx="3" class="w" stroke-dasharray="6 3"/>
    <path class="a" d="M22 78q13-28 26 0t26 0v8H22z"/>
    <g fill="currentColor" stroke="none"><circle cx="28" cy="66" r="1.4"/><circle cx="38" cy="58" r="1.4"/><circle cx="47" cy="66" r="1.4"/><circle cx="56" cy="74" r="1.4"/><circle cx="64" cy="66" r="1.4"/><circle cx="72" cy="72" r="1.4"/><circle cx="33" cy="72" r="1.4"/><circle cx="60" cy="80" r="1.4"/></g>
    ${arrowR(94, 60)}
    ${tee(130, 26)}
    <path class="a" stroke="none" d="M146 66q7-14 14 0t14 0v5h-28z"/>`),
  sublimation: svg('0 0 200 110', `
    <rect x="18" y="6" width="164" height="13" rx="2" class="w"/>
    <path d="M44 26q4 5 0 10t0 10M100 26q4 5 0 10t0 10M156 26q4 5 0 10t0 10" stroke-width="1.5"/>
    <g class="a" stroke="none"><circle cx="62" cy="40" r="3"/><circle cx="74" cy="54" r="3"/><circle cx="84" cy="44" r="3"/><circle cx="118" cy="52" r="3"/><circle cx="130" cy="40" r="3"/><circle cx="142" cy="58" r="3"/></g>
    <path d="M12 78q12-9 24 0t24 0 24 0 24 0 24 0 24 0 24 0"/>
    <path d="M12 78q12 9 24 0t24 0 24 0 24 0 24 0 24 0 24 0"/>
    <g class="a" stroke="none"><circle cx="36" cy="78" r="3"/><circle cx="60" cy="78" r="3"/><circle cx="84" cy="78" r="3"/><circle cx="108" cy="78" r="3"/><circle cx="132" cy="78" r="3"/><circle cx="156" cy="78" r="3"/></g>
    <path d="M12 98h176" stroke-dasharray="1 6" stroke-width="1.5"/>`),
  stick: svg('0 0 200 110', `
    <rect x="8" y="76" width="184" height="16" rx="2" class="w"/>
    <path d="M8 84h184" stroke-dasharray="2 4" stroke-width="1"/>
    <path class="s" d="M24 74l6 16 6-16 6 16 6-16 6 16 6-16 6 16 6-16 6 16 6-16" stroke-width="3"/>
    <path d="M158 6 124 70" stroke-width="3"/>
    <ellipse cx="153" cy="15" rx="1.6" ry="4.5" transform="rotate(28 153 15)" stroke-width="1.4"/>
    <path class="s" d="M153 15c26 8 26 40-4 46s-48 2-58 13" stroke-width="2"/>`),
};

// Folientypen (Beschriftungen): je komplexer die Fläche, desto flexibler die Folie
export const folien = {
  monomer: svg('0 0 200 110', `<rect x="14" y="62" width="172" height="26" rx="2" class="w"/><rect x="40" y="55" width="120" height="7" class="a" stroke="none"/><path d="M14 98h172" stroke-dasharray="1 6" stroke-width="1.5"/>`),
  polymer: svg('0 0 200 110', `<path class="w" d="M14 90V66q86-34 172 0v24z"/><path class="s" d="M36 55q64-26 128 0" stroke-width="7" stroke-linecap="butt"/><path d="M14 98h172" stroke-dasharray="1 6" stroke-width="1.5"/>`),
  cast: svg('0 0 200 110', `<path class="w" d="M10 90V70c30 0 36-42 70-42s40 42 72 42h38v20z"/><path class="s" d="M18 62c26 0 32-42 62-42s38 42 68 42h34" stroke-width="7" stroke-linecap="butt"/><circle cx="80" cy="86" r="0"/><path d="M10 98h180" stroke-dasharray="1 6" stroke-width="1.5"/>`),
};

// Banner-Materialien
const eyelets = (pts) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" class="w"/>`).join('');
const meshHoles = () => {
  let s = '';
  for (let y = 26; y <= 86; y += 8) for (let x = 26; x <= 176; x += 8) s += `<circle cx="${x}" cy="${y}" r="1.3"/>`;
  return `<g fill="currentColor" stroke="none" opacity=".55">${s}</g>`;
};
export const banner = {
  vinyl: svg('0 0 200 110', `<rect x="14" y="14" width="172" height="82" rx="2" class="w"/>${eyelets([[24, 24], [100, 24], [176, 24], [24, 86], [100, 86], [176, 86]])}<rect x="38" y="40" width="88" height="14" class="a" stroke="none"/><rect x="38" y="60" width="124" height="6" fill="currentColor" stroke="none"/>`),
  mesh: svg('0 0 200 110', `<rect x="14" y="14" width="172" height="82" rx="2" class="w"/>${meshHoles()}<rect x="40" y="42" width="84" height="12" class="a" stroke="none" opacity=".9"/>${eyelets([[24, 24], [176, 24], [24, 86], [176, 86]])}<path d="M0 36q10-6 20 0M0 56q10-6 20 0M180 46q10-6 20 0M180 66q10-6 20 0" stroke-width="1.6"/>`),
  blockout: svg('0 0 200 110', `<rect x="44" y="8" width="146" height="72" rx="2" class="w"/><rect x="66" y="22" width="70" height="10" fill="currentColor" stroke="none" opacity=".35"/><rect x="29" y="19" width="146" height="72" rx="2" fill="currentColor"/><rect x="14" y="30" width="146" height="72" rx="2" class="w"/><rect x="34" y="52" width="80" height="12" class="a" stroke="none"/><rect x="34" y="70" width="104" height="6" fill="currentColor" stroke="none"/>`),
};

// Aufkleber-Materialien
export const kleber = {
  polymer: svg('0 0 200 110', `<rect x="20" y="18" width="160" height="80" rx="8" class="w" stroke-dasharray="4 3"/><path class="a" d="M36 26h118a8 8 0 0 1 8 8v34l-26 24H36a8 8 0 0 1-8-8V34a8 8 0 0 1 8-8z"/><path class="w" d="M162 68l-26 24c-2-15 9-25 26-24z"/>`),
  hightack: svg('0 0 200 110', `<path class="w" d="M10 96V78l12-7 10 9 12-8 12 6 12-9 12 8 12-6 12 9 12-7 12 7 12-8 12 9 12-6 12 6v19z"/><path class="s" d="M34 70l10-6 12 6 12-9 12 8 12-6 12 9 12-7 12 7 12-8 10 6" stroke-width="7" stroke-linecap="butt"/><path d="M60 40v14M60 54l-5-5M60 54l5-5M100 34v18M100 52l-5-5M100 52l5-5M140 40v14M140 54l-5-5M140 54l5-5" stroke-width="1.8"/>`),
  doming: svg('0 0 200 110', `<path d="M16 86h168"/><rect x="40" y="78" width="120" height="7" class="a" stroke="none"/><path class="w" d="M40 78C50 40 150 40 160 78z" opacity=".85"/><path d="M64 60c14-9 44-12 64-6" stroke-width="2" opacity=".5"/><path d="M40 98h120M40 94v8M160 94v8" stroke-width="1.4"/>`),
};
