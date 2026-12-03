import { NextResponse } from 'next/server';
import { getR2Client, sanitizeFileName, uploadObjectToR2 } from '@/lib/server/r2Client';

export async function POST(req: Request) {
  try {
    const payload = await req.json();
    const {
      fileName,
      fileDataUrl,
      fileType,
      folder = 'vehicles',
      subfolder = 'documents',
      entityId = '',
    } = payload || {};

    if (!fileDataUrl || typeof fileDataUrl !== 'string') {
      return NextResponse.json({ error: 'fileDataUrl is required' }, { status: 400 });
    }

    const matches = fileDataUrl.match(/^data:([A-Za-z-+/]+);base64,(.+)$/);
    let buffer: Buffer;
    let mimeType = fileType || 'application/octet-stream';

    if (matches && matches.length === 3) {
      mimeType = matches[1];
      buffer = Buffer.from(matches[2], 'base64');
    } else {
      buffer = Buffer.from(fileDataUrl, 'base64');
    }

    const { isConfigured, config } = getR2Client();
    const cleanName = sanitizeFileName(fileName || `upload_${Date.now()}`);
    const entityPrefix = entityId ? `${sanitizeFileName(entityId)}/` : '';
    const key = `${folder}/${subfolder}/${entityPrefix}${Date.now()}_${cleanName}`;
    const publicUrl = `${config.publicBaseUrl.replace(/\/$/, '')}/${key}`;

    const { uploaded, errorDetail } = await uploadObjectToR2({
      bucket: config.bucket,
      key,
      body: buffer,
      contentType: mimeType,
      originalName: fileName || 'unnamed',
      folder,
    });

    return NextResponse.json({
      success: true,
      r2Uploaded: uploaded,
      r2Url: publicUrl,
      r2Key: key,
      bucket: config.bucket,
      fileName: cleanName,
      fileSize: buffer.length,
      mimeType,
      publicUrl,
      provider: 'Cloudflare R2',
      note: uploaded
        ? 'Uploaded to Cloudflare R2 bucket'
        : isConfigured
          ? `Fallback active: ${errorDetail}`
          : 'R2 endpoint ready',
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: 'Failed to process file upload', details: message }, { status: 400 });
  }
}
