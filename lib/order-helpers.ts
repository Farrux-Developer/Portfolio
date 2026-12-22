import type { OrderSubmissionInput } from '@/lib/order-schema';

export function escapeTelegramHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function generateOrderReference(date: Date = new Date()): string {
  const yy = String(date.getUTCFullYear()).slice(-2);
  const mm = String(date.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(date.getUTCDate()).padStart(2, '0');
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `FD-${yy}${mm}${dd}-${suffix}`;
}

export function formatTelegramOrderHtml(
  refId: string,
  data: OrderSubmissionInput
): string {
  const lines = [
    `<b>New Website Order · ${escapeTelegramHtml(refId)}</b>`,
    '',
    `<b>Client:</b> ${escapeTelegramHtml(data.name)}${
      data.company ? ` (${escapeTelegramHtml(data.company)})` : ''
    }`,
    `<b>Channel:</b> ${escapeTelegramHtml(data.contactChannel)} — ${escapeTelegramHtml(
      data.contactValue
    )}`,
    data.email ? `<b>Email:</b> ${escapeTelegramHtml(data.email)}` : null,
    `<b>Type:</b> ${escapeTelegramHtml(data.projectType)}`,
    `<b>Design:</b> ${escapeTelegramHtml(data.designTier)}`,
    `<b>Timeline:</b> ${escapeTelegramHtml(data.timeline)}`,
    `<b>Budget:</b> ${escapeTelegramHtml(data.budgetBracket)} (${escapeTelegramHtml(
      data.currency
    )})`,
    `<b>Integrations:</b> ${
      data.integrations.length > 0
        ? data.integrations.map(escapeTelegramHtml).join(', ')
        : 'None'
    }`,
    data.referenceCase
      ? `<b>Inspired by:</b> ${escapeTelegramHtml(data.referenceCase)}`
      : null,
    `<b>Locale:</b> ${escapeTelegramHtml(data.locale.toUpperCase())}`,
    '',
    `<b>Brief:</b>\n${escapeTelegramHtml(data.notes)}`,
  ].filter(Boolean);

  return lines.join('\n');
}

export function formatOrderEmailText(
  refId: string,
  data: OrderSubmissionInput
): string {
  const lines = [
    `New Website Order · ${refId}`,
    '',
    `Client: ${data.name}${data.company ? ` (${data.company})` : ''}`,
    `Preferred channel: ${data.contactChannel} — ${data.contactValue}`,
    data.email ? `Email: ${data.email}` : null,
    `Project type: ${data.projectType}`,
    `Design tier: ${data.designTier}`,
    `Timeline: ${data.timeline}`,
    `Budget: ${data.budgetBracket} (${data.currency})`,
    `Integrations: ${data.integrations.length > 0 ? data.integrations.join(', ') : 'None'}`,
    data.referenceCase ? `Inspired by: ${data.referenceCase}` : null,
    `Locale: ${data.locale.toUpperCase()}`,
    '',
    'Project brief:',
    data.notes,
  ].filter((line): line is string => line !== null);

  return lines.join('\n');
}

export function buildMailtoOrderHref(
  refId: string,
  data: OrderSubmissionInput,
  recipient = 'farruxwebsitedeveloper@gmail.com'
): string {
  const subject = encodeURIComponent(
    `Website Order · ${refId} (${data.projectType})`
  );
  const body = encodeURIComponent(formatOrderEmailText(refId, data));
  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}

const memoryBuckets = new Map<string, number[]>();

export async function checkSlidingWindowRateLimit(
  identifier: string,
  maxRequests = 5,
  windowMs = 15 * 60 * 1000,
  upstash?: { url?: string; token?: string }
): Promise<{ allowed: boolean; remaining: number }> {
  const safeKey = `order-rl:${identifier.replace(/[^a-zA-Z0-9._:-]/g, '_')}`;

  if (upstash?.url && upstash?.token) {
    try {
      const ttlSeconds = Math.ceil(windowMs / 1000);
      const res = await fetch(`${upstash.url}/incr/${encodeURIComponent(safeKey)}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${upstash.token}` },
        signal: AbortSignal.timeout(2500),
      });
      if (res.ok) {
        const json = (await res.json()) as { result?: number };
        const count = Number(json.result ?? 1);
        if (count === 1) {
          await fetch(
            `${upstash.url}/expire/${encodeURIComponent(safeKey)}/${ttlSeconds}`,
            {
              method: 'POST',
              headers: { Authorization: `Bearer ${upstash.token}` },
              signal: AbortSignal.timeout(2500),
            }
          );
        }
        return {
          allowed: count <= maxRequests,
          remaining: Math.max(0, maxRequests - count),
        };
      }
    } catch {
      // Fall through cleanly to local in-memory limiter
    }
  }

  const now = Date.now();
  const windowStart = now - windowMs;
  const timestamps = (memoryBuckets.get(safeKey) ?? []).filter(
    (ts) => ts > windowStart
  );
  if (timestamps.length >= maxRequests) {
    memoryBuckets.set(safeKey, timestamps);
    return { allowed: false, remaining: 0 };
  }
  timestamps.push(now);
  memoryBuckets.set(safeKey, timestamps);
  return { allowed: true, remaining: Math.max(0, maxRequests - timestamps.length) };
}
