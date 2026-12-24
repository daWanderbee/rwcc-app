// "Add to calendar" for the webinar: a Google Calendar link and an .ics file
// (Outlook, Apple Calendar). Shared by the email (server) and the form's
// thank-you screen (client), so keep this free of server-only imports.

// 5 Jan 2027, 4:00 PM IST = 10:30 UTC.
// ponytail: one hour assumed; the copy only says "4:00 PM onwards". Change END
// if the session runs longer.
const START = '20270105T103000Z';
const END = '20270105T113000Z';
const TITLE = 'RWCC Masterclass: Making Your Restaurant the Talk of the Town';

/** `details` is the event body; pass the join link in it when the reader is a registrant. */
export function googleCalendarUrl(details: string, location = 'Microsoft Teams') {
  const q = new URLSearchParams({ action: 'TEMPLATE', text: TITLE, dates: `${START}/${END}`, details, location });
  return `https://calendar.google.com/calendar/render?${q}`;
}

/** RFC 5545 text escaping: backslash, comma, semicolon, newline. */
const icsText = (s: string) => s.replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1').replace(/\r?\n/g, '\\n');

export function icsFile(details: string, location = 'Microsoft Teams') {
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Restaurants Who Care Club//Webinar//EN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:rwcc-webinar-20270105@restaurantswhocare.com',
    `DTSTAMP:${START}`,
    `DTSTART:${START}`,
    `DTEND:${END}`,
    `SUMMARY:${icsText(TITLE)}`,
    `DESCRIPTION:${icsText(details)}`,
    `LOCATION:${icsText(location)}`,
    'BEGIN:VALARM',
    'TRIGGER:-PT15M',
    'ACTION:DISPLAY',
    'DESCRIPTION:RWCC Masterclass starts in 15 minutes',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n') + '\r\n';
}

// Public copy (thank-you screen, /webinar/calendar.ics): no join link, so the
// link stays with people who registered.
export const PUBLIC_DETAILS =
  'RWCC Masterclass with Shreh Madan, Co-founder, Burgrill. Your joining link is in your confirmation email and WhatsApp.';
