import { NextRequest, NextResponse } from 'next/server';

const buckets = new Map<string, { n: number; reset: number }>();

function rateOk(ip: string): boolean {
  const now = Date.now();
  const row = buckets.get(ip);
  if (!row || now > row.reset) {
    buckets.set(ip, { n: 1, reset: now + 15 * 60_000 });
    return true;
  }
  if (row.n >= 8) return false;
  row.n += 1;
  return true;
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.ip ||
      'unknown';
    if (!rateOk(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Try again in 15 minutes.' },
        { status: 429, headers: { 'Retry-After': '900' } }
      );
    }

    const body = await req.json();
    if (body.company) {
      // Honeypot filled — pretend success
      return NextResponse.json({ ok: true });
    }

    const name = String(body.name || '').trim().slice(0, 120);
    const email = String(body.email || '').trim().toLowerCase().slice(0, 200);
    const phone = String(body.phone || '').trim().slice(0, 40);
    const service = String(body.service || '').trim().slice(0, 40);
    const message = String(body.message || '').trim().slice(0, 2000);

    if (!name || !email || !service || !message) {
      return NextResponse.json(
        { error: 'Name, email, service and details are required.' },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Enter a valid email.' }, { status: 400 });
    }

    const notify = process.env.NOTIFY_EMAIL || process.env.ADMIN_EMAIL;
    const resendKey = process.env.RESEND_API_KEY;
    const from = process.env.EMAIL_FROM || 'Hama Info Tech <onboarding@resend.dev>';

    if (resendKey && notify) {
      const controller = new AbortController();
      const t = setTimeout(() => controller.abort(), 12_000);
      try {
        await fetch('https://api.resend.com/emails', {
          method: 'POST',
          signal: controller.signal,
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from,
            to: [notify],
            subject: `Info Tech request: ${service} — ${name}`,
            text: [`Name: ${name}`, `Email: ${email}`, `Phone: ${phone}`, `Service: ${service}`, '', message].join(
              '\n'
            ),
          }),
        });
      } catch (e) {
        console.error('[request] email', e instanceof Error ? e.message : e);
      } finally {
        clearTimeout(t);
      }
    } else {
      console.log('[request]', { name, email, phone, service, message: message.slice(0, 200) });
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error('[request]', e);
    return NextResponse.json({ error: 'Could not process request' }, { status: 500 });
  }
}
