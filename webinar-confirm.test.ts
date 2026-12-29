// Run: node --experimental-strip-types webinar-confirm.test.ts
// Checks phone normalisation, the WhatsApp template payload and email escaping.
// No network: sendWebinarConfirmation itself is not called.
import assert from 'node:assert/strict';

const { toWaNumber, whatsappPayload, emailContent, WEBINAR_INFO } = await import('./src/lib/webinar-confirm.ts');

assert.equal(toWaNumber('98765 43210'), '919876543210');
assert.equal(toWaNumber('+91 98765-43210'), '919876543210');
assert.equal(toWaNumber('09876543210'), '919876543210');
assert.equal(toWaNumber('+1 415 555 0100'), '14155550100');

const p = whatsappPayload('9876543210', 'Aarav Sharma', 'https://meet.test/x', 'rwcc_webinar_confirmation');
assert.equal(p.to, '919876543210');
assert.equal(p.template.name, 'rwcc_webinar_confirmation');
assert.equal(p.template.components.length, 1);
assert.deepEqual(
  p.template.components[0].parameters.map((x) => ('text' in x ? x.text : '')),
  ['Aarav', `"${WEBINAR_INFO.title}"`, WEBINAR_INFO.when, 'https://meet.test/x'],
);

const e = emailContent('<b>Eve</b> Doe', 'https://meet.test/x?a=1&b=2');
assert.match(e.subject, /joining link/);
assert.ok(e.html.includes('&lt;b&gt;Eve&lt;/b&gt;'), 'name is escaped in html');
assert.ok(!e.html.includes('<b>Eve</b>'));
assert.ok(e.html.includes('https://meet.test/x?a=1&amp;b=2'), 'link is escaped in html');
assert.ok(e.text.includes('https://meet.test/x?a=1&b=2'), 'plain text keeps the raw link');

const { teamAlertFields } = await import('./src/lib/webinar-confirm.ts');
assert.deepEqual(
  teamAlertFields({ Company: 'Cafe', Last_Name: 'Ria', Phone: '98765 43210', Email: undefined, Designation: '', Address_City: 'Pune' }),
  ['Cafe', 'Ria', '-', '98765 43210', '-', 'Pune'],
  'empty fields become "-" so Meta accepts the template',
);

console.log('webinar-confirm: all checks passed');

// Calendar: UTC times, RFC 5545 escaping, and the join link only where asked.
const { googleCalendarUrl, icsFile, PUBLIC_DETAILS } = await import('./src/lib/webinar-calendar.ts');
const g = new URL(googleCalendarUrl('Join: https://x.test/a?b=1'));
assert.equal(g.searchParams.get('dates'), '20270105T103000Z/20270105T113000Z'); // 4:00 PM IST
assert.equal(g.searchParams.get('details'), 'Join: https://x.test/a?b=1');
const ics = icsFile('a, b; c\nd');
assert.ok(ics.includes('DTSTART:20270105T103000Z\r\n'));
assert.ok(ics.includes('DESCRIPTION:a\\, b\\; c\\nd\r\n'));
assert.ok(!PUBLIC_DETAILS.includes('http'), 'public calendar copy carries no join link');
assert.ok(e.html.includes('calendar.google.com'), 'email has the calendar button');
console.log('webinar-calendar: all checks passed');
