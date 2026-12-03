import { NextResponse } from 'next/server';
import { recordGpsPing } from '@/lib/server/telemetryStore';

export async function POST(req: Request) {
  try {
    const pingData = await req.json();
    if (!pingData?.tripId || !pingData?.vehiclePlate) {
      return NextResponse.json({ error: 'tripId and vehiclePlate are required' }, { status: 400 });
    }
    const result = await recordGpsPing(pingData);
    return NextResponse.json({ success: true, savedTo: result.source });
  } catch (err) {
    const detail = err instanceof Error ? err.message : 'Invalid JSON payload';
    return NextResponse.json({ error: 'Invalid JSON payload', detail }, { status: 400 });
  }
}
