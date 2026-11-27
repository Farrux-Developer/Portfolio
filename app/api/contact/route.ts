import { NextRequest, NextResponse } from 'next/server';
import { contactSchema } from '@/lib/portfolio';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: 'Please check the highlighted fields and try again.',
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // Validated payload ready to forward to Resend / Postmark / webhook in production
    return NextResponse.json(
      {
        ok: true,
        receivedAt: new Date().toISOString(),
        sender: parsed.data.name,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: 'Invalid request payload.',
      },
      { status: 400 }
    );
  }
}
