import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      service: 'hama-info-tech',
      ts: Date.now(),
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
