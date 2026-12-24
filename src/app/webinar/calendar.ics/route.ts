import { icsFile, PUBLIC_DETAILS } from '@/lib/webinar-calendar';

// Downloadable calendar event for the thank-you screen. Static: no join link.
export function GET() {
  return new Response(icsFile(PUBLIC_DETAILS), {
    headers: {
      'content-type': 'text/calendar; charset=utf-8',
      'content-disposition': 'attachment; filename="rwcc-masterclass.ics"',
    },
  });
}
