// Prüft alle generierten Seiten auf fehlende lokale Dateien (Bilder, CSS, JS, Links).
// Aufruf: node quelle/pruefen.mjs
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'website');
const pages = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) { if (f !== 'assets') walk(p); } else if (f.endsWith('.html')) pages.push(p); } })(SITE);

let bad = 0, checked = 0;
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const refs = [...html.matchAll(/(?:src|href|poster|data-lb|data-img)="([^"]+)"/g), ...html.matchAll(/srcset="([^"]+)"/g)]
    .flatMap((m) => m[0].startsWith('srcset') ? m[1].split(',').map((s) => s.trim().split(' ')[0]) : [m[1]]);
  for (let r of refs) {
    if (/^(https?:|mailto:|tel:|#|data:)/.test(r)) continue;
    r = r.split('#')[0].split('?')[0];
    if (!r) continue;
    let target = r.startsWith('/') ? join(SITE, r) : resolve(dirname(page), r);
    if (r.endsWith('/') || existsSync(target) && statSync(target).isDirectory()) target = join(target, 'index.html');
    checked++;
    if (!existsSync(target)) { bad++; console.log('FEHLT', page.replace(SITE, ''), '→', r); }
  }
}
console.log(`${pages.length} Seiten, ${checked} Verweise geprüft, ${bad} fehlen.`);
