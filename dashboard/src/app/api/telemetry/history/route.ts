import { NextResponse } from 'next/server';
import { getGpsHistory } from '@/lib/server/telemetryStore';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const tripId = searchParams.get('tripId');
  if (!tripId) {
    return NextResponse.json({ error: 'tripId query param required' }, { status: 400 });
  }
  const limit = parseInt(searchParams.get('limit') || '50', 10);
  const history = await getGpsHistory(tripId, Number.isNaN(limit) ? 50 : limit);
  return NextResponse.json({ history });
}
