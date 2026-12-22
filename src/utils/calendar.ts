import { EVENT_DATA } from '../data/eventData';

/**
 * Generates a timezone-locked Asia/Kolkata Google Calendar URL.
 * Event: Monday, 25 January 2027, 11:00 AM – 2:00 PM IST (UTC+05:30 -> 05:30–08:30Z).
 */
export function getGoogleCalendarUrl(): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${EVENT_DATA.bride} & ${EVENT_DATA.groom} — ${EVENT_DATA.title}`,
    dates: '20270125T053000Z/20270125T083000Z',
    ctz: EVENT_DATA.timezone,
    details: `${EVENT_DATA.invitePrelude} ${EVENT_DATA.bride} & ${EVENT_DATA.groom}.\n\n${EVENT_DATA.timeDisplay}\nDirections: ${EVENT_DATA.mapsUrl}`,
    location: `${EVENT_DATA.venueName}, ${EVENT_DATA.venueAddress}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile(): void {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Sifana M & Muhammed Sanoof N//Wedding Reception//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-TIMEZONE:Asia/Kolkata',
    'BEGIN:VTIMEZONE',
    'TZID:Asia/Kolkata',
    'X-LIC-LOCATION:Asia/Kolkata',
    'BEGIN:STANDARD',
    'TZOFFSETFROM:+0530',
    'TZOFFSETTO:+0530',
    'TZNAME:IST',
    'DTSTART:19700101T000000',
    'END:STANDARD',
    'END:VTIMEZONE',
    'BEGIN:VEVENT',
    'UID:sifana-muhammed-sanoof-20270125@sifana.sanoofsifana.space',
    'DTSTAMP:20261222T000000Z',
    'DTSTART;TZID=Asia/Kolkata:20270125T110000',
    'DTEND;TZID=Asia/Kolkata:20270125T140000',
    `SUMMARY:${EVENT_DATA.bride} & ${EVENT_DATA.groom} — ${EVENT_DATA.title}`,
    `DESCRIPTION:${EVENT_DATA.invitePrelude} ${EVENT_DATA.bride} & ${EVENT_DATA.groom}. Directions: ${EVENT_DATA.mapsUrl}`,
    `LOCATION:${EVENT_DATA.venueName}, ${EVENT_DATA.venueAddress}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = EVENT_DATA.icsFileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
