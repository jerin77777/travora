import { NextResponse } from 'next/server';
import { getR2Client } from '@/lib/server/r2Client';

export async function GET() {
  const { isConfigured, config } = getR2Client();
  return NextResponse.json({
    status: 'ok',
    configured: isConfigured,
    bucket: config.bucket,
    endpoint: config.endpoint,
    publicBaseUrl: config.publicBaseUrl,
    provider: 'Cloudflare R2 Object Storage',
  });
}
