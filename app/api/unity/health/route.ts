import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    service: 'ARFIT Fullstack (Next.js API)',
    timestamp: Date.now(),
  });
}
