/* Formularversand der Website (Befunde B02 und B06): Kontaktanfrage, Kurzbewerbung, Lehre und Schnuppertag.
   Vercel Function, Versand über die REST-API von Resend. Keine Abhängigkeiten.

   Environment Variables in Vercel (Settings, Environment Variables), nie im Code:
     RESEND_API_KEY   Pflicht. Ohne Schlüssel antwortet der Endpunkt mit 503, die Website zeigt dann die Fehlermeldung.
     MAIL_FROM        Absender, z. B. "Website W. Rokitzky AG <noreply@rokitzky.ch>". Die Domain muss in Resend bestätigt sein.
     MAIL_TO_INFO     Empfänger allgemein, Standard info@rokitzky.ch
     MAIL_TO_SERVICE  Empfänger für Service und Pikett, Standard service@rokitzky.ch
     MAIL_TO_JOBS     Empfänger für Bewerbungen, Lehre und Schnuppertage, Standard wie MAIL_TO_INFO
                      (Besprechung vom 14.12.2026: Bewerbungen gehen an info@rokitzky.ch)

   Jede Art von Anfrage hat einen eigenen Betreff und eine eigene Farbe im Kopf der Mail, damit sie im Postfach sofort
   erkennbar ist: Projektanfrage blau, Serviceanfrage orange, Bewerbung grün, Lehre und Schnuppertag violett. */
'use strict';

const MAIL = /^[^@\s<>"]+@[^@\s<>"]+\.[^@\s<>"]+$/;
const MIN_MS = 2500;
const MAX_FILE = 3 * 1024 * 1024;
const FILE_TYPES = { 'application/pdf': 'pdf', 'image/jpeg': 'jpg', 'image/png': 'png' };

const clean = (v, max = 200) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim().slice(0, max);
const oneLine = (v, max) => clean(v, max).replace(/\s+/g, ' ');

function stamp() {
  return new Intl.DateTimeFormat('de-CH', { timeZone: 'Europe/Zurich', dateStyle: 'medium', timeStyle: 'short' }).format(new Date());
}

const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const TYPES = {
  projekt: { label: 'Projektanfrage', color: '#4d6182' },
  service: { label: 'Serviceanfrage', color: '#c2410c' },
  bewerbung: { label: 'Bewerbung', color: '#15803d' },
  lehre: { label: 'Lehre und Schnuppertag', color: '#6d28d9' }
};

function html(type, subject, lines, msg, page) {
  const t = TYPES[type] || TYPES.projekt;
  const val = (k, v) => k === 'Mail' ? `<a href="mailto:${esc(v)}" style="color:${t.color}">${esc(v)}</a>` : k === 'Telefon' ? `<a href="tel:${esc(v.replace(/[^+\d]/g, ''))}" style="color:${t.color}">${esc(v)}</a>` : esc(v);
  const rows = lines.filter(([, v]) => v).map(([k, v]) => `<tr><td style="padding:7px 16px 7px 0;color:#6b7280;vertical-align:top;width:130px">${esc(k)}</td><td style="padding:7px 0;vertical-align:top">${val(k, v)}</td></tr>`).join('');
  return `<!doctype html><html lang="de"><body style="margin:0;padding:0;background:#f3f5f9">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f5f9;padding:24px 0"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#141c2c">
<tr><td style="background:${t.color};padding:16px 24px;color:#ffffff;font-size:13px;font-weight:bold;letter-spacing:2px;text-transform:uppercase">${esc(t.label)}</td></tr>
<tr><td style="padding:24px">
<h1 style="margin:0 0 18px;font-size:20px;line-height:1.3">${esc(subject)}</h1>
<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-top:1px solid #e5e7eb">${rows}</table>
${msg ? `<h2 style="margin:22px 0 8px;font-size:15px">Nachricht</h2><p style="margin:0;white-space:pre-wrap">${esc(msg)}</p>` : ''}
<p style="margin:26px 0 0;font-size:12px;color:#6b7280">Seite: ${esc(page || 'unbekannt')}<br>Gesendet: ${esc(stamp())}</p>
</td></tr></table></td></tr></table></body></html>`;
}

function build(kind, b) {
  const name = oneLine(b.name, 120), mail = oneLine(b.mail, 160), tel = oneLine(b.tel, 40), msg = clean(b.msg, 5000);
  const errors = [];
  if (!name) errors.push('name');
  if (mail && !MAIL.test(mail)) errors.push('mail');
  const lines = [['Name', name], ['Telefon', tel], ['Mail', mail]];
  let subject, to, type;

  if (kind === 'anfrage') {
    const thema = oneLine(b.thema, 80);
    if (!mail) errors.push('mail');
    lines.push(['Thema', thema]);
    to = /Service|Pikett/i.test(thema) ? 'service' : 'info';
    type = to === 'service' ? 'service' : 'projekt';
    subject = `${TYPES[type].label}: ${thema || 'ohne Thema'} (${name || 'ohne Name'})`;
  } else if (kind === 'bewerbung') {
    const beruf = oneLine(b.beruf, 120);
    if (!tel) errors.push('tel');
    if (!beruf) errors.push('beruf');
    lines.push(['Beruf', beruf], ['Erfahrung', oneLine(b.erfahrung, 80)], ['Rückruf', oneLine(b.rueckruf, 80)], ['Stelle', oneLine(b.stelle, 120)]);
    subject = `Bewerbung: ${beruf || 'ohne Angabe'} (${name || 'ohne Name'})`;
    to = 'jobs'; type = 'bewerbung';
  } else if (kind === 'lehre') {
    const beruf = oneLine(b.lehrberuf, 120), anliegen = oneLine(b.anliegen, 40) || 'Schnuppertag';
    if (!tel && !mail) errors.push('tel');
    if (!beruf) errors.push('lehrberuf');
    lines.push(['Anliegen', anliegen], ['Lehrberuf', beruf]);
    subject = `${anliegen}: ${beruf || 'ohne Angabe'} (${name || 'ohne Name'})`;
    to = 'jobs'; type = 'lehre';
  } else {
    errors.push('kind');
  }
  const page = oneLine(b.page, 200);
  const text = [
    subject, '',
    ...lines.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
    ...(msg ? ['', 'Nachricht:', msg] : []),
    '', `Seite: ${page || 'unbekannt'}`, `Gesendet: ${stamp()}`
  ].join('\n');
  const sub = oneLine(subject || '', 180);
  return { errors, subject: sub, text, html: errors.length ? '' : html(type, sub, lines, msg, page), type, to, mail };
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); res.status(405).json({ ok: false, error: 'methode' }); return; }

  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = null; } }
  if (!b || typeof b !== 'object') { res.status(400).json({ ok: false, error: 'daten' }); return; }

  // Spamschutz: verstecktes Feld und Mindestzeit zwischen Anzeigen und Absenden.
  if (clean(b.website)) { res.status(200).json({ ok: true }); return; }
  if (!(Number(b.t) >= MIN_MS)) { res.status(429).json({ ok: false, error: 'zu_schnell' }); return; }

  const kind = clean(b.kind, 20) || 'anfrage';
  const m = build(kind, b);
  if (m.errors.length) { res.status(400).json({ ok: false, error: 'felder', fields: m.errors }); return; }

  const attachments = [];
  if (b.attachment && b.attachment.data && kind !== 'anfrage') {
    const ext = FILE_TYPES[clean(b.attachment.type, 60)];
    const data = String(b.attachment.data).replace(/^data:[^,]*,/, '');
    const size = Math.floor(data.length * 3 / 4);
    if (!ext || size > MAX_FILE) { res.status(400).json({ ok: false, error: 'datei' }); return; }
    const base = oneLine(b.attachment.name, 80).replace(/\.[a-z0-9]+$/i, '').replace(/[^\p{L}\p{N} _]/gu, '').trim() || 'Lebenslauf';
    attachments.push({ filename: `${base}.${ext}`, content: data });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) { res.status(503).json({ ok: false, error: 'nicht_eingerichtet' }); return; }

  const info = process.env.MAIL_TO_INFO || 'info@rokitzky.ch';
  const to = { info, service: process.env.MAIL_TO_SERVICE || 'service@rokitzky.ch', jobs: process.env.MAIL_TO_JOBS || info }[m.to];
  const payload = { from: process.env.MAIL_FROM || 'Website W. Rokitzky AG <noreply@rokitzky.ch>', to: [to], subject: m.subject, text: m.text, html: m.html };
  if (m.mail) payload.reply_to = m.mail;
  if (attachments.length) payload.attachments = attachments;

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!r.ok) { res.status(502).json({ ok: false, error: 'versand' }); return; }
    res.status(200).json({ ok: true });
  } catch {
    res.status(502).json({ ok: false, error: 'versand' });
  }
};

module.exports.build = build;
