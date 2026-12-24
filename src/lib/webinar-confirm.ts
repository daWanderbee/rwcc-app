/**
 * Webinar registration confirmation: one email (from no-reply@chuk.in, sent by
 * chuk.in) and one WhatsApp template message (from the Chuk number on the Cloud
 * API), both carrying the joining link.
 *
 * Called from /api/join after the Zoho lead is saved. Each channel is optional
 * and independent: a missing env var or a failed send is logged and skipped,
 * never surfaced to the registrant, because the lead is already safe in Zoho.
 *
 * Env: WEBINAR_JOIN_URL (nothing sends without it)
 *      CHUK_MAIL_RELAY_URL, CHUK_MAIL_RELAY_KEY
 *      WHATSAPP_ACCESS_TOKEN, WHATSAPP_PHONE_NUMBER_ID, WHATSAPP_WEBINAR_TEMPLATE
 */

// ponytail: one webinar, hard-coded. Move to a table keyed by webinar slug
// when a second one runs.
export const WEBINAR_INFO = {
  title: 'Making Your Restaurant the Talk of the Town',
  series: 'RWCC Masterclass | The Restaurant Playbook',
  speaker: 'Shreh Madan, Co-founder, Burgrill',
  when: 'Tuesday, 5th Jan 2027, 4:00 PM onwards (IST)',
};

import { googleCalendarUrl } from './webinar-calendar.ts';

type Registrant = { name: string; email?: string; phone: string };

/** Indian 10-digit mobiles get the 91 prefix; anything else is sent as typed, digits only. */
export function toWaNumber(phone: string) {
  const d = phone.replace(/\D/g, '').replace(/^0+/, '');
  return d.length === 10 ? `91${d}` : d;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export function emailContent(name: string, link: string) {
  const first = name.split(' ')[0] || 'there';
  const cal = googleCalendarUrl(`RWCC Masterclass with ${WEBINAR_INFO.speaker}.\n\nJoin here: ${link}`, link);
  const subject = `You're in! Your joining link for "${WEBINAR_INFO.title}"`;
  const text = [
    `Hi ${first},`,
    '',
    `You're registered for the ${WEBINAR_INFO.series} with ${WEBINAR_INFO.speaker}.`,
    '',
    `Session: "${WEBINAR_INFO.title}"`,
    `When: ${WEBINAR_INFO.when}`,
    `Join here: ${link}`,
    `Add to Google Calendar: ${cal}`,
    '',
    'See you there,',
    'Team RWCC by Chuk',
    '',
    'You got this email because you registered at restaurantswhocare.com/webinar. Replies to this address are not read; for help, WhatsApp +91 78000-34448.',
  ].join('\n');

  const html = `<!doctype html><html><body style="margin:0;background:#FFF2E0;font-family:Arial,Helvetica,sans-serif;color:#4A1525">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FFF2E0"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:2px solid #942A45;border-radius:20px;overflow:hidden">
<tr><td style="background:#ED544B;padding:28px 28px 24px">
<p style="margin:0 0 8px;font-size:12px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;color:#4A1525">${esc(WEBINAR_INFO.series)}</p>
<h1 style="margin:0;font-size:28px;line-height:1.15;color:#F2DABB">You're in, ${esc(first)}!</h1>
</td></tr>
<tr><td style="padding:24px 28px">
<p style="margin:0 0 16px;font-size:16px;line-height:1.5">You're registered for <b>&quot;${esc(WEBINAR_INFO.title)}&quot;</b> with ${esc(WEBINAR_INFO.speaker)}.</p>
<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;background:#942A45;border-radius:14px"><tr><td style="padding:16px 18px;color:#FFF2E0;font-size:15px;line-height:1.6">
<b style="color:#F3B343">When</b><br>${esc(WEBINAR_INFO.when)}
</td></tr></table>
<p style="margin:24px 0" align="center"><a href="${esc(link)}" style="display:inline-block;background:#942A45;color:#FFF2E0;text-decoration:none;font-weight:bold;font-size:16px;padding:14px 32px;border-radius:999px">Join the webinar</a></p>
<p style="margin:-8px 0 24px" align="center"><a href="${esc(cal)}" style="display:inline-block;border:2px solid #942A45;color:#942A45;text-decoration:none;font-weight:bold;font-size:15px;padding:10px 24px;border-radius:999px">&#128197; Add to Google Calendar</a></p>
<p style="margin:0 0 6px;font-size:13px;color:#4A1525">Or paste this link into your browser:</p>
<p style="margin:0 0 20px;font-size:13px;word-break:break-all"><a href="${esc(link)}" style="color:#942A45">${esc(link)}</a></p>
<p style="margin:0;font-size:15px">See you there,<br><b>Team RWCC by Chuk</b></p>
</td></tr>
<tr><td style="background:#F2DABB;padding:14px 28px;font-size:12px;line-height:1.5;color:#4A1525">You got this email because you registered at restaurantswhocare.com/webinar. Replies to this address are not read; for help, WhatsApp +91 78000-34448.</td></tr>
</table></td></tr></table></body></html>`;

  return { subject, text, html };
}

// chuk.in already sends as no-reply@chuk.in (WP Mail SMTP, Gmail mailer), so
// we hand it the rendered mail rather than holding SMTP credentials here.
// Relay: chuk.in Code Snippet #185 "RWCC webinar mail relay".
async function sendEmail(to: string, name: string, link: string) {
  const { CHUK_MAIL_RELAY_URL, CHUK_MAIL_RELAY_KEY } = process.env;
  if (!CHUK_MAIL_RELAY_URL || !CHUK_MAIL_RELAY_KEY) return console.warn('[webinar-confirm] mail relay not configured, email skipped');
  const res = await fetch(CHUK_MAIL_RELAY_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-rwcc-key': CHUK_MAIL_RELAY_KEY },
    body: JSON.stringify({ to, ...emailContent(name, link) }),
  });
  const body = await res.json().catch(() => null);
  if (!res.ok || !body?.ok) throw new Error(`mail relay ${res.status}: ${JSON.stringify(body)}`);
}

/** Template body params, in order: {{1}} first name, {{2}} session, {{3}} when, {{4}} link. */
// Utility template, no header image: the marketing version (rwcc_webinar_registration)
// was accepted by the API but Meta dropped it for Indian numbers.
export function whatsappPayload(phone: string, name: string, link: string, template: string) {
  const param = (text: string) => ({ type: 'text', text });
  return {
    messaging_product: 'whatsapp',
    to: toWaNumber(phone),
    type: 'template',
    template: {
      name: template,
      language: { code: 'en' },
      components: [
        {
          type: 'body',
          parameters: [
            param(name.split(' ')[0] || 'there'),
            param(`"${WEBINAR_INFO.title}"`),
            param(WEBINAR_INFO.when),
            param(link),
          ],
        },
      ],
    },
  };
}

async function sendWhatsApp(phone: string, name: string, link: string) {
  const { WHATSAPP_ACCESS_TOKEN, WHATSAPP_PHONE_NUMBER_ID, WHATSAPP_WEBINAR_TEMPLATE } = process.env;
  if (!WHATSAPP_ACCESS_TOKEN || !WHATSAPP_PHONE_NUMBER_ID) {
    return console.warn('[webinar-confirm] WhatsApp not configured, message skipped');
  }
  const res = await fetch(`https://graph.facebook.com/v21.0/${WHATSAPP_PHONE_NUMBER_ID}/messages`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', Authorization: `Bearer ${WHATSAPP_ACCESS_TOKEN}` },
    body: JSON.stringify(whatsappPayload(phone, name, link, WHATSAPP_WEBINAR_TEMPLATE || 'rwcc_webinar_confirmation')),
  });
  if (!res.ok) throw new Error(`whatsapp ${res.status}: ${await res.text().catch(() => '')}`);
}

export async function sendWebinarConfirmation(r: Registrant) {
  const link = process.env.WEBINAR_JOIN_URL;
  if (!link) return console.warn('[webinar-confirm] WEBINAR_JOIN_URL not set, nothing sent');
  const results = await Promise.allSettled([
    r.email ? sendEmail(r.email, r.name, link) : Promise.resolve(),
    sendWhatsApp(r.phone, r.name, link),
  ]);
  results.forEach((x, i) => {
    if (x.status === 'rejected') console.error(`[webinar-confirm] ${i ? 'whatsapp' : 'email'} failed:`, x.reason);
  });
}
