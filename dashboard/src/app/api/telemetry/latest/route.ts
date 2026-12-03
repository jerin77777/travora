import { NextResponse } from 'next/server';
import { getLatestGps } from '@/lib/server/telemetryStore';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const tripId = searchParams.get('tripId') || undefined;
  const vehiclePlate = searchParams.get('vehiclePlate') || undefined;

  const latest = await getLatestGps(tripId, vehiclePlate);
  return NextResponse.json({ telemetry: latest || null });
}
