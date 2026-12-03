/**
 * Netlify Function: web-contact
 * 
 * Endpoint: POST /.netlify/functions/web-contact
 * 
 * Prijíma JSON s poľami: name, email, company, message
 * Posiela e-mail cez Resend API na info@adlify.eu.
 * 
 * Premenné prostredia (Netlify Site settings → Environment variables):
 *   - RESEND_API_KEY    — API kľúč z resend.com (tvar: re_xxx...)
 *   - CONTACT_TO_EMAIL  — kam posielať (default: info@adlify.eu)
 *   - CONTACT_FROM      — odosielateľ (default: "Adlify Web <noreply@adlify.eu>")
 * 
 * Anti-spam: jednoduchý honeypot field "_gotcha" — keď je vyplnený, ticho ignorujeme.
 */

import { saveLead, lastLeadError, resendFetch } from '../lib/lead.mjs';

export default async (req) => {
  // CORS pre prípadné fetch z iných domén (default: same-origin)
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json', ...corsHeaders },
    });
  }

  // Parse body
  let body;
  try {
    body = await req.json();
  } catch (e) {
    return new Response(JSON.stringify({ error: 'Invalid JSON' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json', ...corsHeaders },
    });
  }

  // Diagnostika odosielania (bez citlivých údajov): je kľúč, z akej domény sa posiela a čo o nej hovorí Resend
  if (body && body.diag === true) {
    const k = process.env.RESEND_API_KEY || '';
    const from = process.env.CONTACT_FROM || 'Adlify Web <noreply@adlify.eu>';
    const out = { key: !!k, from_domain: (from.match(/@([^>\s]+)/) || [])[1] || null, to_domain: ((process.env.CONTACT_TO_EMAIL || 'info@adlify.eu').split('@')[1]) || null, resend: null, domains: null };
    if (k) {
      try {
        const r = await fetch('https://api.resend.com/domains', { headers: { Authorization: `Bearer ${k}` } });
        const j = await r.json().catch(() => ({}));
        out.resend = r.status + (j && j.name ? ' ' + j.name : '');
        if (Array.isArray(j && j.data)) {
          out.domains = j.data.map((d) => ({ name: d.name, status: d.status, region: d.region }));
          // Pri neoverenej doméne: aké záznamy DNS Resend čaká (verejné hodnoty) a na želanie nové overenie
          for (const d of j.data.filter((x) => x.status !== 'verified')) {
            if (body.verify === true) { const v = await fetch(`https://api.resend.com/domains/${d.id}/verify`, { method: 'POST', headers: { Authorization: `Bearer ${k}` } }); out.verify = v.status; }
            const one = await fetch(`https://api.resend.com/domains/${d.id}`, { headers: { Authorization: `Bearer ${k}` } }).then((x) => x.json()).catch(() => null);
            if (one && Array.isArray(one.records)) out.records = one.records.map((x) => ({ record: x.record, type: x.type, name: x.name, value: x.value, status: x.status, priority: x.priority }));
          }
        }
      } catch (e) { out.resend = 'sieť'; }
    }
    return new Response(JSON.stringify(out), { status: 200, headers: { 'Content-Type': 'application/json', ...corsHeaders } });
  }

  const { name = '', email = '', company = '', message = '', plan = '', period = '', topic = '', phone = '', source = '', _gotcha = '' } = body;

  // Honeypot: ak je vyplnený, predstierame úspech a vyhodíme
  if (_gotcha) {
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json', ...corsHeaders },
    });
  }

  // Validácia
  if (!name || !email || !message) {
    return new Response(JSON.stringify({ error: 'Chýbajú povinné polia (meno, e-mail, správa).' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json', ...corsHeaders },
    });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return new Response(JSON.stringify({ error: 'Neplatný e-mail.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json', ...corsHeaders },
    });
  }

  // Dopyt najprv zapíšeme do aplikácie (Leady); e-mail je druhý krok
  const leadSaved = await saveLead({ name, company, email, phone, message, topic, plan: plan ? `${plan}${period ? ' (' + period + ')' : ''}` : '', source, website: body.website, lang: body.lang, page: body.page, form: 'kontakt' });

  const RESEND_API_KEY  = process.env.RESEND_API_KEY;
  const TO              = process.env.CONTACT_TO_EMAIL || 'info@adlify.eu';
  const FROM            = process.env.CONTACT_FROM     || 'Adlify Web <noreply@adlify.eu>';

  if (!RESEND_API_KEY) {
    console.error('[web-contact] RESEND_API_KEY nie je nastavený v Netlify env vars.');
    if (leadSaved) return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'Content-Type': 'application/json', ...corsHeaders } });
    return new Response(JSON.stringify({ error: 'Server konfiguračná chyba.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json', ...corsHeaders },
    });
  }

  // Prepare email content
  const safeText = (s) => String(s).replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));
  const subject = plan
    ? `Záujem o plán ${plan} — ${name}`
    : `Nová správa z webu — ${name}`;

  const planRow = plan
    ? `<tr><td style="padding: 8px 0; color: #6b6b6b;">Záujem o plán</td><td style="padding: 8px 0; font-weight: 700; color: #F16434;">${safeText(plan)}${period ? ` <span style="color: #6b6b6b; font-weight: 400;">(${safeText(period)})</span>` : ''}</td></tr>`
    : '';

  const html = `
    <!DOCTYPE html>
    <html>
    <body style="font-family: -apple-system, system-ui, sans-serif; background: #f5f4f1; padding: 32px; color: #0a0a0a;">
      <div style="max-width: 560px; margin: 0 auto; background: white; border-radius: 16px; padding: 32px; border: 1px solid rgba(0,0,0,0.08);">
        <div style="font-family: ui-monospace, monospace; font-size: 11px; color: #6b6b6b; letter-spacing: 0.05em; margin-bottom: 8px;">[ ${plan ? 'PRICING ZÁUJEM' : 'NOVÝ KONTAKT'} ]</div>
        <h1 style="font-size: 22px; font-weight: 700; letter-spacing: -0.02em; margin: 0 0 24px 0;">${plan ? `Záujem o plán ${safeText(plan)}` : 'Nová správa z webu'}</h1>

        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          ${planRow}
          <tr><td style="padding: 8px 0; color: #6b6b6b; width: 140px;">Meno</td><td style="padding: 8px 0; font-weight: 600;">${safeText(name)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b6b6b;">E-mail</td><td style="padding: 8px 0; font-weight: 600;"><a href="mailto:${safeText(email)}" style="color: #F16434;">${safeText(email)}</a></td></tr>
          ${phone ? `<tr><td style="padding: 8px 0; color: #6b6b6b;">Telefón</td><td style="padding: 8px 0; font-weight: 600;"><a href="tel:${safeText(phone.replace(/\s/g, ''))}" style="color: #F16434;">${safeText(phone)}</a></td></tr>` : ''}
          ${company ? `<tr><td style="padding: 8px 0; color: #6b6b6b;">Firma / Web</td><td style="padding: 8px 0; font-weight: 600;">${safeText(company)}</td></tr>` : ''}
          ${topic ? `<tr><td style="padding: 8px 0; color: #6b6b6b;">Téma</td><td style="padding: 8px 0; font-weight: 600;">${safeText(topic)}</td></tr>` : ''}
          ${source ? `<tr><td style="padding: 8px 0; color: #6b6b6b;">Zdroj</td><td style="padding: 8px 0; font-size: 12px; color: #6b6b6b;">${safeText(source)}</td></tr>` : ''}
        </table>

        <div style="margin-top: 24px; padding: 16px; background: #f5f4f1; border-radius: 12px; border-left: 3px solid #F16434;">
          <div style="font-family: ui-monospace, monospace; font-size: 10px; color: #6b6b6b; letter-spacing: 0.05em; margin-bottom: 8px;">SPRÁVA</div>
          <div style="white-space: pre-wrap; line-height: 1.55;">${safeText(message)}</div>
        </div>

        <p style="margin-top: 32px; font-size: 12px; color: #6b6b6b;">Prijatá z formulára na adlify.eu — ${new Date().toLocaleString('sk-SK', { timeZone: 'Europe/Bratislava' })}</p>
      </div>
    </body>
    </html>
  `;

  const text = `${plan ? `Záujem o plán ${plan}${period ? ` (${period})` : ''}` : 'Nová správa z webu Adlify'}

Meno: ${name}
E-mail: ${email}
${company ? `Firma / Web: ${company}\n` : ''}${plan ? `Plán: ${plan}${period ? ` (${period})` : ''}\n` : ''}
Správa:
${message}

---
Prijatá: ${new Date().toLocaleString('sk-SK', { timeZone: 'Europe/Bratislava' })}
  `.trim();

  // Posielame e-mail cez Resend
  try {
    // 1) E-mail TEBE (notifikácia o novom kontakte)
    const resp = await resendFetch({
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        reply_to: email,
        subject,
        html,
        text,
      }),
    });

    if (!resp.ok) {
      const errText = await resp.text();
      console.error('[web-contact] Resend API error (notification):', resp.status, errText);
      if (leadSaved) return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'Content-Type': 'application/json', ...corsHeaders } });
      return new Response(JSON.stringify({ error: 'Nepodarilo sa odoslať e-mail.', detail: `e-mail ${resp.status}; ${lastLeadError() || 'zápis neznámy'}` }), {
        status: 502,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      });
    }

    // 2) Potvrdzovací e-mail KLIENTOVI (best-effort, nezlyhá hlavný flow)
    try {
      // Texty potvrdenia podľa jazyka stránky, z ktorej dopyt prišiel
      const L = {
        sk: { subj: 'Ďakujeme za správu — Adlify', hi: 'Ďakujeme', p: 'Vašu správu sme prijali. Ozveme sa vám čo najskôr v pracovných dňoch.', yours: 'Vaša správa', bye: 'Pekný deň,', team: 'tím Adlify', auto: 'Toto je automatické potvrdenie prijatia vašej správy. Ak niečo súri, napíšte priamo na' },
        cs: { subj: 'Děkujeme za zprávu — Adlify', hi: 'Děkujeme', p: 'Vaši zprávu jsme přijali. Ozveme se vám co nejdříve v pracovních dnech.', yours: 'Vaše zpráva', bye: 'Hezký den,', team: 'tým Adlify', auto: 'Toto je automatické potvrzení přijetí vaší zprávy. Pokud něco spěchá, napište přímo na' },
        hu: { subj: 'Köszönjük az üzenetét — Adlify', hi: 'Köszönjük', p: 'Üzenetét megkaptuk. Munkanapokon a lehető leghamarabb jelentkezünk.', yours: 'Az Ön üzenete', bye: 'Szép napot,', team: 'az Adlify csapata', auto: 'Ez egy automatikus visszaigazolás az üzenete beérkezéséről. Ha sürgős, írjon közvetlenül ide:' },
        en: { subj: 'Thank you for your message — Adlify', hi: 'Thank you', p: 'We have received your message and will get back to you as soon as possible on working days.', yours: 'Your message', bye: 'Have a nice day,', team: 'the Adlify team', auto: 'This is an automatic confirmation that we received your message. If it is urgent, write directly to' },
        de: { subj: 'Danke für Ihre Nachricht — Adlify', hi: 'Vielen Dank', p: 'Wir haben Ihre Nachricht erhalten und melden uns an Werktagen so bald wie möglich.', yours: 'Ihre Nachricht', bye: 'Schönen Tag,', team: 'Ihr Adlify-Team', auto: 'Dies ist eine automatische Bestätigung, dass wir Ihre Nachricht erhalten haben. Wenn es eilt, schreiben Sie direkt an' },
      };
      const lg = L[String(body.lang || 'sk').slice(0, 2).toLowerCase()] || L.sk;
      const first = safeText(String(name).trim().split(/\s+/)[0] || '');
      const confirmSubject = lg.subj;
      const confirmHtml = `
        <!DOCTYPE html>
        <html>
        <body style="font-family: -apple-system, system-ui, sans-serif; background: #f5f4f1; padding: 32px; color: #0a0a0a;">
          <div style="max-width: 560px; margin: 0 auto; background: white; border-radius: 16px; padding: 40px; border: 1px solid rgba(0,0,0,0.08);">
            <h1 style="font-size: 26px; font-weight: 700; letter-spacing: -0.025em; margin: 0 0 16px 0; line-height: 1.15;">${lg.hi}${first ? ', ' + first : ''}!</h1>
            <p style="font-size: 16px; line-height: 1.6; color: #2a2a2a; margin: 0 0 24px 0;">${lg.p}</p>
            <div style="margin: 24px 0; padding: 20px; background: #f5f4f1; border-radius: 12px; border-left: 3px solid #F16434;">
              <div style="font-size: 12px; color: #6b6b6b; margin-bottom: 8px;">${lg.yours}</div>
              <div style="white-space: pre-wrap; line-height: 1.55; font-size: 14px; color: #2a2a2a;">${safeText(message)}</div>
            </div>
            <hr style="border: none; border-top: 1px solid rgba(0,0,0,0.08); margin: 32px 0 20px 0;" />
            <p style="font-size: 13px; line-height: 1.55; color: #6b6b6b; margin: 0;">${lg.bye}<br /><strong style="color: #2a2a2a;">${lg.team}</strong></p>
            <p style="font-size: 12px; line-height: 1.5; color: #9a9a9a; margin: 16px 0 0 0;">${lg.auto} <a href="mailto:info@adlify.eu" style="color: #F16434;">info@adlify.eu</a>.</p>
          </div>
        </body>
        </html>
      `;
      const confirmText = `${lg.hi}${first ? ', ' + String(name).trim().split(/\s+/)[0] : ''}!

${lg.p}

${lg.yours}:
${message}

${lg.bye}
${lg.team}

---
${lg.auto} info@adlify.eu.`;

      await resendFetch({
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: FROM,
          to: [email],
          subject: confirmSubject,
          reply_to: 'info@adlify.eu',
          html: confirmHtml,
          text: confirmText,
        }),
      });
    } catch (confirmErr) {
      // Best-effort: ak potvrdenie zlyhá, hlavný flow ostáva ok
      console.error('[web-contact] confirmation email error (non-fatal):', confirmErr);
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json', ...corsHeaders },
    });
  } catch (err) {
    console.error('[web-contact] fetch error:', err);
    if (leadSaved) return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'Content-Type': 'application/json', ...corsHeaders } });
    return new Response(JSON.stringify({ error: 'Sieťová chyba pri odoslaní.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json', ...corsHeaders },
    });
  }
};
