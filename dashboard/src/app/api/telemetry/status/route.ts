import { NextResponse } from 'next/server';
import { getTelemetryStatusSnapshot } from '@/lib/server/telemetryStore';

export async function GET() {
  return NextResponse.json(getTelemetryStatusSnapshot());
}
