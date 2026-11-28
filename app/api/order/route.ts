import { NextRequest, NextResponse } from 'next/server';
import { processWebsiteOrder } from '@/lib/order-service';

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: 'VALIDATION_ERROR',
        errorKey: 'errors.validationFailed',
      },
      { status: 400 }
    );
  }

  const forwarded = req.headers.get('x-forwarded-for');
  const clientIp =
    forwarded?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'unknown-client';

  const result = await processWebsiteOrder(body, clientIp);

  if (!result.ok) {
    const status =
      result.code === 'RATE_LIMITED'
        ? 429
        : result.code === 'BOT_DETECTED'
          ? 403
          : 400;
    return NextResponse.json(result, { status });
  }

  return NextResponse.json(result, { status: 200 });
}
