/**
 * Preklad zostaveného slovenského webu do ďalších jazykov (30. 11. 2026).
 * Slovenské stránky v dist/ sa rozložia na textové jednotky; pre každý jazyk sa podľa slovníka
 * src/i18n/<jazyk>.json vyrobí kópia stránky pod /<jazyk>/… s preloženými textami a odkazmi.
 *   node scripts/preklad.mjs extract   → src/i18n/sk-units.json (zoznam jednotiek na preklad)
 *   node scripts/preklad.mjs           → vyrobí jazykové stránky v dist/
 */
import fs from 'node:fs';
import path from 'node:path';
import { parse, parseFragment, serialize } from 'parse5';

const DIST = 'dist', I18N = 'src/i18n';
const LANGS = ['cs', 'hu', 'en', 'de'];
const SKIP_DIRS = new Set(['cs', 'hu', 'en', 'de', 'konfig-v2', '_astro', '_assets', 'img', 'js', 'fonts']);
const SKIP_EL = new Set(['script', 'style', 'svg', 'noscript', 'template', 'iframe', 'head', 'code', 'pre']);
const ATTRS = ['alt', 'title', 'placeholder', 'aria-label', 'data-plan-name', 'data-m-req', 'data-m-send', 'data-m-ok', 'data-m-err'];
const SITE = 'https://adlify.eu';
const SLUGS = {
  sluzby: { cs: 'sluzby', hu: 'szolgaltatasok', en: 'services', de: 'leistungen' },
  cennik: { cs: 'cenik', hu: 'arak', en: 'pricing', de: 'preise' },
  'o-nas': { cs: 'o-nas', hu: 'rolunk', en: 'about', de: 'ueber-uns' },
  kontakt: { cs: 'kontakt', hu: 'kapcsolat', en: 'contact', de: 'kontakt' },
  faq: { cs: 'faq', hu: 'gyik', en: 'faq', de: 'faq' },
  portfolio: { cs: 'portfolio', hu: 'portfolio', en: 'portfolio', de: 'portfolio' },
  audit: { cs: 'audit', hu: 'audit', en: 'audit', de: 'audit' },
  blog: { cs: 'blog', hu: 'blog', en: 'blog', de: 'blog' },
  cookies: { cs: 'cookies', hu: 'cookie-k', en: 'cookies', de: 'cookies' },
  'ochrana-udajov': { cs: 'ochrana-udaju', hu: 'adatvedelem', en: 'privacy', de: 'datenschutz' },
  'obchodne-podmienky': { cs: 'obchodni-podminky', hu: 'aszf', en: 'terms', de: 'agb' },
  'web-brief': { cs: 'web-brief', hu: 'web-brief', en: 'web-brief', de: 'web-brief' },
};
const HTML_LANG = { cs: 'cs', hu: 'hu', en: 'en', de: 'de' };

const walkFiles = (dir, rel = '') => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  if (e.isDirectory()) return rel === '' && SKIP_DIRS.has(e.name) ? [] : walkFiles(path.join(dir, e.name), rel + e.name + '/');
  return e.name.endsWith('.html') && !/^audit-(cs|hu|en|de)\.html$/.test(e.name) ? [rel + e.name] : [];
});
const norm = (s) => s.replace(/\s+/g, ' ').trim();
const hasLetters = (s) => /[A-Za-zÀ-ž]/.test(s.replace(/<[^>]*>/g, '').replace(/\{\{s\d+\}\}/g, '').replace(/&[a-z]+;/g, ''));
const attr = (n, k) => n.attrs?.find((a) => a.name === k);
const isText = (n) => n.nodeName === '#text';
const directText = (n) => (n.childNodes || []).some((c) => isText(c) && c.value.trim() && /[A-Za-zÀ-ž]/.test(c.value));

/** innerHTML s vnorenými svg nahradenými značkami {{sN}}; vráti aj pôvodné svg */
function unitOf(el) {
  const svgs = [];
  const html = serialize(el).replace(/<svg[\s\S]*?<\/svg>/g, (m) => { svgs.push(m); return `{{s${svgs.length - 1}}}`; });
  return { key: norm(html), svgs };
}
function visit(node, onUnit, onAttr) {
  for (const c of node.childNodes || []) {
    if (!c.tagName) continue;
    if (SKIP_EL.has(c.tagName)) continue;
    if (attr(c, 'data-no-tr') !== undefined) continue;
    for (const k of ATTRS) { const a = attr(c, k); if (a && a.value.trim() && hasLetters(a.value)) onAttr(c, a); }
    if (directText(c)) onUnit(c); else visit(c, onUnit, onAttr);
  }
}
function headParts(doc, cb) {
  const html = doc.childNodes.find((n) => n.tagName === 'html'), head = html.childNodes.find((n) => n.tagName === 'head');
  for (const n of head.childNodes) {
    if (n.tagName === 'title') { const t = n.childNodes[0]; if (t) cb(t, 'value'); }
    if (n.tagName === 'meta') { const nm = (attr(n, 'name') || attr(n, 'property'))?.value || ''; const c = attr(n, 'content'); if (c && /^(description|og:title|og:description|twitter:title|twitter:description)$/.test(nm)) cb(c, 'value'); }
  }
  return { html, head };
}
const locPath = (p, lang) => {
  // '/sluzby/google-ads/' → '/de/leistungen/google-ads/'
  const m = p.match(/^\/([^/?#]*)(.*)$/); if (!m) return p;
  const first = m[1], rest = m[2];
  if (first === '') return `/${lang}/` + rest.replace(/^\//, '');
  if (/\.[a-z0-9]+$/i.test(first) && first !== '404.html') return p;
  if (['cs', 'hu', 'en', 'de', '_astro', '_assets', 'img', 'js', 'fonts', 'konfig-v2', '.netlify'].includes(first)) return p;
  return `/${lang}/${SLUGS[first]?.[lang] ?? first}${rest}`;
};

const files = walkFiles(DIST);
if (process.argv[2] === 'extract') {
  const units = new Map();
  const add = (k, f) => { if (!hasLetters(k)) return; if (!units.has(k)) units.set(k, f); };
  for (const f of files) {
    const doc = parse(fs.readFileSync(path.join(DIST, f), 'utf8'));
    headParts(doc, (o, k) => add(norm(o[k]), f));
    visit(doc, (el) => add(unitOf(el).key, f), (el, a) => add(norm(a.value), f));
  }
  fs.writeFileSync(path.join(I18N, 'sk-units.json'), JSON.stringify([...units.keys()], null, 0));
  const chars = [...units.keys()].reduce((s, k) => s + k.length, 0);
  console.log(`stránok ${files.length}, jednotiek ${units.size}, znakov ${chars}`);
  process.exit(0);
}

// Ceny v mene krajiny (cs → Kč, hu → Ft): kurz, zaokrúhlenie a ručné výnimky sú v src/i18n/ceny.json
const CENY = JSON.parse(fs.readFileSync(path.join(I18N, 'ceny.json'), 'utf8'));
const NUM = '(\\d{1,3}(?:[ \\u00a0]\\d{3})+|\\d+)(?:,(\\d+))?';
const RE_RANGE = new RegExp(NUM + '(\\s*[–-]\\s*)' + NUM + '[ \\u00a0]?€', 'g'), RE_ONE = new RegExp(NUM + '[ \\u00a0]?€', 'g');
function mena(text, lang) {
  if (!CENY.kurz[lang] || !text.includes('€')) return text;
  const conv = (i, d) => { const eur = parseFloat(i.replace(/[  ]/g, '') + (d ? '.' + d : '')), r = CENY.rucne[lang]?.[String(eur)], z = CENY.zaokruhlenie[lang];
    const v = r ?? Math.max(z, Math.round((eur * CENY.kurz[lang]) / z) * z); return String(v).replace(/\B(?=(\d{3})+$)/g, ' '); };
  return text.replace(RE_RANGE, (_, a, ad, sep, b, bd) => `${conv(a, ad)}${sep}${conv(b, bd)} ${CENY.mena[lang]}`).replace(RE_ONE, (_, a, ad) => `${conv(a, ad)} ${CENY.mena[lang]}`);
}
function menaDoc(node, lang) {
  for (const c of node.childNodes || []) {
    if (isText(c)) { c.value = mena(c.value, lang); continue; }
    if (!c.tagName || ['script', 'style', 'svg', 'code', 'pre'].includes(c.tagName) || attr(c, 'data-no-mena')) continue;
    for (const a of c.attrs || []) if ([...ATTRS, 'content'].includes(a.name)) a.value = mena(a.value, lang);
    menaDoc(c.tagName === 'template' ? c.content : c, lang);
  }
}

// Obsah len pre niektoré jazyky: data-len="sk cs" ostane len v nich, data-skry="cs" sa v nich vynechá
function lenPre(node, lang) {
  node.childNodes = (node.childNodes || []).filter((c) => { if (!c.tagName) return true;
    const l = attr(c, 'data-len'), s = attr(c, 'data-skry');
    if ((l && !l.value.split(' ').includes(lang)) || (s && s.value.split(' ').includes(lang))) return false;
    lenPre(c, lang); return true; });
}

const stav = [];
for (const lang of LANGS) {
  const fp = path.join(I18N, lang + '.json'); if (!fs.existsSync(fp)) { console.log(`[preklad] ${lang}: slovník chýba, preskakujem`); stav.push([lang, 0, 1, 0]); continue; }
  // doplnky-<jazyk>.json: preklady pridané po dávkach (majú prednosť)
  const xp = path.join(I18N, `doplnky-${lang}.json`);
  const dict = { ...JSON.parse(fs.readFileSync(fp, 'utf8')), ...(fs.existsSync(xp) ? JSON.parse(fs.readFileSync(xp, 'utf8')) : {}) }; let miss = 0, done = 0; const missing = new Set();
  const tr = (k) => { if (!hasLetters(k)) return null; if (k in dict) { done++; return dict[k]; } miss++; missing.add(k); return null; };
  for (const f of files) {
    const doc = parse(fs.readFileSync(path.join(DIST, f), 'utf8'));
    lenPre(doc, lang);
    const { html } = headParts(doc, (o, k) => { const t = tr(norm(o[k])); if (t != null) o[k] = t; });
    const la = attr(html, 'lang'); if (la) la.value = HTML_LANG[lang];
    visit(doc, (el) => { const u = unitOf(el), t = tr(u.key); if (t == null) return; const frag = parseFragment(el, t.replace(/\{\{s(\d+)\}\}/g, (_, i) => u.svgs[+i] ?? '')); el.childNodes = frag.childNodes; el.childNodes.forEach((c) => (c.parentNode = el)); },
      (el, a) => { const t = tr(norm(a.value)); if (t != null) a.value = t; });
    menaDoc(doc, lang);
    // odkazy
    const skPath = '/' + f.replace(/index\.html$/, '').replace(/\.html$/, '');
    (function links(n) { for (const c of n.childNodes || []) { if (!c.tagName) continue;
      if (c.tagName === 'a' || c.tagName === 'link') { const h = attr(c, 'href'), sw = attr(c, 'data-lang'), rel = attr(c, 'rel')?.value || '', abs = c.tagName === 'link' ? SITE : '';
        if (h && sw) h.value = abs + (sw.value === 'sk' ? skPath : locPath(skPath, sw.value));
        else if (h && rel === 'canonical') h.value = SITE + locPath(skPath, lang);
        else if (h && c.tagName === 'a' && h.value.startsWith('/') && !h.value.startsWith('//')) h.value = locPath(h.value, lang); }
      if (c.tagName === 'meta' && attr(c, 'property')?.value === 'og:url') attr(c, 'content').value = SITE + locPath(skPath, lang);
      if (c.tagName === 'form') { const a = attr(c, 'action'); if (a && a.value.startsWith('/') && !a.value.startsWith('/.')) a.value = locPath(a.value, lang); }
      links(c); } })(doc);
    const out = path.join(DIST, locPath(skPath, lang), f.endsWith('index.html') || skPath === '/' ? 'index.html' : '');
    const outFile = f === '404.html' ? path.join(DIST, lang, '404.html') : out;
    fs.mkdirSync(path.dirname(outFile), { recursive: true }); fs.writeFileSync(outFile, serialize(doc));
  }
  fs.writeFileSync(path.join(I18N, `chyba-${lang}.json`), JSON.stringify([...missing], null, 0));
  stav.push([lang, done, miss, missing.size]);
  console.log(`[preklad] ${lang}: ${files.length} stránok, preložených jednotiek ${done}, chýba ${miss} (${missing.size} rôznych)`);
}
for (const f of files) { const fp = path.join(DIST, f), t = fs.readFileSync(fp, 'utf8'); if (!t.includes('data-len')) continue; const doc = parse(t); lenPre(doc, 'sk'); fs.writeFileSync(fp, serialize(doc)); }

// Prehľad postupu prekladu (len pracovná stránka, nie je v menu ani vo vyhľadávačoch)
{
  const N = { cs: 'Čeština', hu: 'Maďarčina', en: 'Angličtina', de: 'Nemčina' }, kedy = new Date().toLocaleString('sk-SK', { timeZone: 'Europe/Bratislava' });
  const rows = stav.map(([l, d, m, u]) => { const p = d + m ? Math.round((d / (d + m)) * 100) : 0; return `<div class="r"><b>${N[l]}</b><div class="bar"><i style="width:${p}%"></i></div><span>${p} %</span><small>${u ? 'chýba ' + u + ' textov' : p === 100 ? 'hotovo' : 'nezačaté'}</small>${p ? `<a href="/${l}/">pozrieť</a>` : '<em></em>'}</div>`; }).join('');
  fs.mkdirSync(path.join(DIST, 'preklad-stav'), { recursive: true });
  fs.writeFileSync(path.join(DIST, 'preklad-stav', 'index.html'), `<!doctype html><html lang="sk"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Stav prekladu webu</title><style>body{font:16px/1.5 system-ui,sans-serif;max-width:640px;margin:40px auto;padding:0 20px;color:#16181b}h1{font-size:26px;letter-spacing:-.02em}.r{display:grid;grid-template-columns:110px 1fr 52px;gap:6px 12px;align-items:center;padding:16px 0;border-top:1px solid #e6e3dc}.bar{height:10px;background:#eee9df;border-radius:99px;overflow:hidden}.bar i{display:block;height:100%;background:linear-gradient(100deg,#F16434,#E85D9C)}.r span{font-weight:650;text-align:right}.r small{grid-column:2;color:#6c6e73}.r a{grid-column:3;color:#E8623B;font-size:14px;text-align:right}p{color:#6c6e73}</style><h1>Stav prekladu webu</h1><p>Naposledy zostavené ${kedy}. Percentá sú podiel preložených textov na všetkých stránkach. Čo chýba, je na stránke zatiaľ po slovensky.</p>${rows}</html>`);
}
