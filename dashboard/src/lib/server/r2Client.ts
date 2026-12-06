import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';

export function sanitizeFileName(fileName: string) {
  return fileName.replace(/[^a-zA-Z0-9._-]/g, '_');
}

export function getR2Client() {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID || '';
  const bucket = process.env.CLOUDFLARE_R2_BUCKET_NAME || 'travora-voyages-media';
  const endpoint = process.env.CLOUDFLARE_R2_ENDPOINT_URL || (accountId ? `https://${accountId}.r2.cloudflarestorage.com` : '');
  const publicBaseUrl = process.env.CLOUDFLARE_R2_PUBLIC_URL || 'https://media.travoravoyages.com';
  const accessKeyId = process.env.CLOUDFLARE_R2_ACCESS_KEY_ID || '';
  const secretAccessKey = process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY || '';

  return {
    isConfigured: Boolean(endpoint && accessKeyId && secretAccessKey),
    config: { bucket, endpoint, publicBaseUrl },
  };
}

export async function uploadObjectToR2(input: {
  bucket: string;
  key: string;
  body: Buffer;
  contentType: string;
  originalName: string;
  folder: string;
}) {
  const { isConfigured, config } = getR2Client();
  if (!isConfigured) return { uploaded: false, errorDetail: 'R2 credentials are not configured' };

  try {
    const client = new S3Client({
      region: 'auto',
      endpoint: config.endpoint,
      credentials: {
        accessKeyId: process.env.CLOUDFLARE_R2_ACCESS_KEY_ID || '',
        secretAccessKey: process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY || '',
      },
    });
    await client.send(new PutObjectCommand({
      Bucket: input.bucket,
      Key: input.key,
      Body: input.body,
      ContentType: input.contentType,
    }));
    return { uploaded: true, errorDetail: null };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'R2 upload failed';
    return { uploaded: false, errorDetail: message };
  }
}
