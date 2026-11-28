import { EVENT_DATA } from '../data/eventData';

export function getGoogleCalendarUrl(): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${EVENT_DATA.groom} & ${EVENT_DATA.bride} — ${EVENT_DATA.title}`,
    dates: '20270125T053000Z/20270125T083000Z',
    details: `${EVENT_DATA.invitationCopy} ${EVENT_DATA.groom} & ${EVENT_DATA.bride}.\n\n${EVENT_DATA.timeDisplay}\nDirections: ${EVENT_DATA.mapsUrl}`,
    location: `${EVENT_DATA.venueName}, ${EVENT_DATA.venueAddress}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile(): void {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Muhammed Sanoof & Sifana//Wedding Reception//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:sanoof-sifana-20270125@palakkad',
    'DTSTAMP:20261128T000000Z',
    'DTSTART:20270125T053000Z',
    'DTEND:20270125T083000Z',
    `SUMMARY:${EVENT_DATA.groom} & ${EVENT_DATA.bride} — ${EVENT_DATA.title}`,
    `DESCRIPTION:${EVENT_DATA.invitationCopy} ${EVENT_DATA.groom} & ${EVENT_DATA.bride}. Directions: ${EVENT_DATA.mapsUrl}`,
    `LOCATION:${EVENT_DATA.venueName}, ${EVENT_DATA.venueAddress}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Sanoof_Sifana_Wedding_Reception.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
