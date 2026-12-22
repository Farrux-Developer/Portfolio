const MINUTE = 60_000;

/**
 * How many hours the clocks in a time zone are ahead of the visitor's.
 * Offsets count in minutes east of UTC, the opposite of getTimezoneOffset().
 */
export function hoursAhead(
  timeZone: string,
  at: Date,
  visitorOffset = -at.getTimezoneOffset()
): number {
  return (offsetOf(timeZone, at) - visitorOffset) / 60;
}

function offsetOf(timeZone: string, at: Date): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
  }).formatToParts(at);
  const read = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value);

  const wallClock = Date.UTC(
    read('year'),
    read('month') - 1,
    read('day'),
    read('hour'),
    read('minute')
  );
  return (wallClock - Math.floor(at.getTime() / MINUTE) * MINUTE) / MINUTE;
}
