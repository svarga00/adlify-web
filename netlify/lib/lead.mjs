/**
 * Zápis dopytu z webu do aplikácie Adlify (tabuľka leads, modul Leady).
 * Používa verejný kľúč a pravidlo databázy „web_insert“ (anon smie len vkladať, nič nečíta ani nemení).
 * Zápis je doplnok k e-mailu: keď zlyhá, formulár pokračuje ďalej.
 */
// Adresa a verejný kľúč projektu Adlify sú tu napevno: premenné prostredia webu môžu ukazovať inam alebo byť staré.
const URL_ = 'https://eidkljfaeqvvegiponwl.supabase.co';
let last = '';
/** Krátky dôvod posledného neúspešného zápisu (bez citlivých údajov). */
export const lastLeadError = () => last;
// Verejný (publishable) kľúč, rovnaký ako v prehliadačovej časti aplikácie
const KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVpZGtsamZhZXF2dmVnaXBvbndsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY4NTgzNjgsImV4cCI6MjA4MjQzNDM2OH0.jFJe_IddYNiO-TOAdxhPSYtSQJlx4i6CFflB0CN4AIQ';
const FREEMAIL = /^(gmail|googlemail|yahoo|outlook|hotmail|live|icloud|me|proton|protonmail|azet|centrum|zoznam|post|pobox|atlas|seznam|email|volny|freemail|citromail|gmx|web|t-online)\.[a-z.]+$/i;
const clean = (v, n) => String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, n);
const domainOf = (web, email) => {
  const w = clean(web, 200).toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').split(/[\/?#\s]/)[0];
  if (/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(w)) return w;
  const d = clean(email, 200).toLowerCase().split('@')[1] || '';
  return d && !FREEMAIL.test(d) ? d : '';
};

/**
 * @param {{name?:string, company?:string, email:string, phone?:string, website?:string, message?:string,
 *          topic?:string, plan?:string, source?:string, lang?:string, page?:string, form:string}} d
 * @returns {Promise<boolean>} true, ak sa dopyt zapísal
 */
export async function saveLead(d) {
  if (!KEY || !d || !d.email) return false;
  const lang = ['sk', 'cs', 'hu', 'en', 'de'].includes(clean(d.lang, 2).toLowerCase()) ? clean(d.lang, 2).toLowerCase() : 'sk';
  const head = [d.topic && `Téma: ${clean(d.topic, 120)}`, d.plan && `Záujem o: ${clean(d.plan, 120)}`, `Jazyk: ${lang}`, d.page && `Stránka: ${clean(d.page, 200)}`].filter(Boolean).join(' · ');
  const row = {
    company_name: clean(d.company, 200) || clean(d.name, 200) || clean(d.email, 200),
    contact_person: clean(d.name, 200) || null,
    email: clean(d.email, 200).toLowerCase(),
    phone: clean(d.phone, 50) || null,
    domain: domainOf(d.website, d.email) || null,
    source: 'website',
    source_query: [clean(d.form, 60), clean(d.source, 100)].filter(Boolean).join(' / ') || null,
    source_url: clean(d.page, 300) || null,
    tags: [clean(d.topic, 60) || clean(d.plan, 60)].filter(Boolean),
    proposal_lang: lang,
    notes: `${head}\n\n${clean(d.message, 5000)}`.trim(),
  };
  const post = (r) => fetch(`${URL_}/rest/v1/leads`, { method: 'POST', headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(r) });
  try {
    let resp = await post(row);
    // Firma s touto doménou už v Leadoch je (doména je jedinečná): zapíšeme dopyt bez domény, doménu necháme v poznámke
    if (resp.status === 409 && row.domain) { const dom = row.domain; resp = await post({ ...row, domain: null, notes: `${row.notes}\n\nWeb: ${dom} (firma s touto doménou už v Leadoch je)` }); }
    if (!resp.ok) { last = `zápis ${resp.status}`; console.error('[lead] zápis zlyhal:', resp.status, (await resp.text()).slice(0, 300)); return false; }
    last = '';
    return true;
  } catch (e) { last = 'zápis: sieť'; console.error('[lead] chyba zápisu:', e); return false; }
}

/**
 * Odoslanie e-mailu cez Resend. Keď doména odosielateľa nie je v Resende overená (adlify.eu),
 * pošle sa to isté z overenej domény, aby dopyt nezapadol; odpoveď ide stále na pôvodnú adresu.
 */
const FALLBACK_FROM = 'Adlify <web@adlify-agency.online>';
export async function resendFetch(init) {
  const url = 'https://api.resend.com/emails';
  const first = await fetch(url, init);
  if (first.ok) return first;
  let payload;
  try { payload = JSON.parse(init.body); } catch (e) { return first; }
  if (!payload || /adlify-agency\.online/.test(String(payload.from || ''))) return first;
  console.error('[mail] prvý pokus zlyhal:', first.status, '– skúšam z overenej domény');
  const retry = { ...payload, from: FALLBACK_FROM, reply_to: payload.reply_to || 'info@adlify.eu' };
  return fetch(url, { ...init, body: JSON.stringify(retry) });
}
