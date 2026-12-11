import { weddingConfig, type CeremonyConfig } from '@/config/wedding.config';

const TZ = weddingConfig.wedding.timezone; // 'Asia/Kolkata'

/**
 * Computes exact UTC compact string (`YYYYMMDDTHHMMSSZ`) for an IST wall-clock date/time.
 * Asia/Kolkata has a fixed UTC+05:30 offset with no DST transitions.
 * Pure synchronous computation for href construction; Temporal is also used on runtime checks.
 */
function istToUtcCompact(dateISO: string, timeHHMMSS: string): string {
  const [y, m, d] = dateISO.split('-').map(Number);
  const [hh, mm, ss] = timeHHMMSS.split(':').map(Number);
  // 05:30 behind wall clock -> UTC epoch ms
  const utcMs = Date.UTC(y, m - 1, d, hh - 5, mm - 30, ss);
  const dt = new Date(utcMs);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${dt.getUTCFullYear()}${pad(dt.getUTCMonth() + 1)}${pad(dt.getUTCDate())}T${pad(dt.getUTCHours())}${pad(dt.getUTCMinutes())}${pad(dt.getUTCSeconds())}Z`;
}

function toLocalCompact(dateISO: string, timeHHMMSS: string): string {
  return `${dateISO.replace(/-/g, '')}T${timeHHMMSS.replace(/:/g, '')}`;
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

export function buildGoogleCalendarUrl(ceremony: CeremonyConfig): string {
  const title = `${ceremony.name.en} (${ceremony.name.mr}) — Sanika & Atharva`;
  const startUtc = istToUtcCompact(ceremony.dateISO, ceremony.startTime);
  const endUtc = istToUtcCompact(ceremony.dateISO, ceremony.endTime);

  const detailsLines = [
    `${ceremony.description.en}`,
    ceremony.muhuratNote ? ceremony.muhuratNote.en : '',
    `Dress Code: ${ceremony.dressCode.en}`,
    `Palette: ${ceremony.swatch.label.en}`,
    '',
    'The Royal Wedding Edit by Kaamanti Enterprises (Demo Showcase)',
  ].filter(Boolean);

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${startUtc}/${endUtc}`,
    details: detailsLines.join('\n'),
    location: ceremony.venue.en,
    ctz: TZ,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function buildIcsContent(ceremony: CeremonyConfig): string {
  const dtStart = toLocalCompact(ceremony.dateISO, ceremony.startTime);
  const dtEnd = toLocalCompact(ceremony.dateISO, ceremony.endTime);
  const stamp = istToUtcCompact('2026-12-11', '12:00:00');
  const summary = `${ceremony.name.en} (${ceremony.name.mr}) — Sanika & Atharva`;
  const description = [
    ceremony.description.en,
    ceremony.muhuratNote ? ceremony.muhuratNote.en : '',
    `Dress Code: ${ceremony.dressCode.en}`,
  ]
    .filter(Boolean)
    .join('\n');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Kaamanti Enterprises//The Royal Wedding Edit//EN',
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
    `UID:${ceremony.id}-sanika-atharva-2027@kaamanti-royal-edit.demo`,
    `DTSTAMP:${stamp}`,
    `DTSTART;TZID=Asia/Kolkata:${dtStart}`,
    `DTEND;TZID=Asia/Kolkata:${dtEnd}`,
    `SUMMARY:${escapeIcsText(summary)}`,
    `LOCATION:${escapeIcsText(ceremony.venue.en)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return lines.join('\r\n');
}

export function downloadCeremonyIcs(ceremony: CeremonyConfig): void {
  const content = buildIcsContent(ceremony);
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `sanika-atharva-${ceremony.id}.ics`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
