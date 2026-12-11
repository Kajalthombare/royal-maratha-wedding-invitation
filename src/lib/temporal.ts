/**
 * Timezone-aware Muhurat countdown & instant conversion powered by the Temporal API,
 * conditionally loading `temporal-polyfill` only when native `globalThis.Temporal` is absent.
 */

export interface CountdownSnapshot {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

type TemporalLike = typeof import('temporal-polyfill').Temporal;

let polyfillPromise: Promise<TemporalLike> | null = null;

export async function ensureTemporal(): Promise<TemporalLike> {
  const g = globalThis as unknown as { Temporal?: TemporalLike };
  if (typeof g.Temporal !== 'undefined') {
    return g.Temporal;
  }
  if (!polyfillPromise) {
    polyfillPromise = import('temporal-polyfill').then((mod) => {
      if (typeof g.Temporal === 'undefined') {
        g.Temporal = mod.Temporal as unknown as TemporalLike;
      }
      return g.Temporal!;
    });
  }
  return polyfillPromise;
}

export async function getCountdownToMuhurat(
  dateStr: string,
  timeStr: string,
  timeZone: string,
): Promise<CountdownSnapshot> {
  const Temporal = await ensureTemporal();
  const now = Temporal.Now.zonedDateTimeISO(timeZone);
  const target = Temporal.PlainDate.from(dateStr)
    .toPlainDateTime(timeStr)
    .toZonedDateTime(timeZone);

  const remaining = now.until(target, {
    largestUnit: 'day',
    smallestUnit: 'second',
    roundingMode: 'trunc',
  });

  if (remaining.sign <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }

  return {
    days: remaining.days,
    hours: remaining.hours,
    minutes: remaining.minutes,
    seconds: remaining.seconds,
    arrived: false,
  };
}

export async function toUtcCompactTimestamp(
  dateStr: string,
  timeStr: string,
  timeZone: string,
): Promise<string> {
  const Temporal = await ensureTemporal();
  const zoned = Temporal.PlainDate.from(dateStr)
    .toPlainDateTime(timeStr)
    .toZonedDateTime(timeZone);
  const instant = zoned.toInstant();
  const utc = instant.toZonedDateTimeISO('UTC');

  const pad = (n: number) => String(n).padStart(2, '0');
  return `${utc.year}${pad(utc.month)}${pad(utc.day)}T${pad(utc.hour)}${pad(utc.minute)}${pad(utc.second)}Z`;
}
