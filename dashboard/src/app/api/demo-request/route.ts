import { NextResponse } from 'next/server';

const EMAILJS_ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+()\d.\-\s]*$/;

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: 'Request body must be valid JSON.' }, { status: 400 });
  }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return NextResponse.json({ error: 'Invalid demo request.' }, { status: 400 });
  }

  const fields = payload as Record<string, unknown>;
  const name = typeof fields.name === 'string' ? fields.name.trim() : '';
  const email = typeof fields.email === 'string' ? fields.email.trim() : '';
  const phone = typeof fields.phone === 'string' ? fields.phone.trim() : '';
  const website = typeof fields.website === 'string' ? fields.website.trim() : '';

  if (website) {
    return NextResponse.json({ error: 'Unable to submit this request.' }, { status: 400 });
  }
  if (name.length < 2 || name.length > 100) {
    return NextResponse.json({ error: 'Enter a name between 2 and 100 characters.' }, { status: 400 });
  }
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 });
  }
  if (phone.length > 30 || !PHONE_PATTERN.test(phone)) {
    return NextResponse.json({ error: 'Enter a valid phone number or leave the field blank.' }, { status: 400 });
  }

  const serviceId = process.env.EMAILJS_SERVICE_ID;
  const templateId = process.env.EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.EMAILJS_PUBLIC_KEY;
  const privateKey = process.env.EMAILJS_PRIVATE_KEY;
  const recipientEmail = process.env.DEMO_REQUEST_TO_EMAIL;

  if (!serviceId || !templateId || !publicKey || !privateKey || !recipientEmail) {
    console.error('Demo request email is not configured. Set the EMAILJS_* and DEMO_REQUEST_TO_EMAIL environment variables.');
    return NextResponse.json({ error: 'Demo requests are temporarily unavailable. Please try again later.' }, { status: 503 });
  }

  try {
    const emailResponse = await fetch(EMAILJS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        accessToken: privateKey,
        template_params: {
          to_email: recipientEmail,
          name,
          email,
          reply_to: email,
          phone: phone || 'Not provided',
        },
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    });

    if (!emailResponse.ok) {
      const providerMessage = await emailResponse.text();
      console.error(`EmailJS rejected a demo request (${emailResponse.status}): ${providerMessage}`);
      return NextResponse.json({ error: 'We could not send your request right now. Please try again later.' }, { status: 502 });
    }
  } catch (error) {
    console.error('EmailJS request failed:', error);
    return NextResponse.json({ error: 'We could not send your request right now. Please try again later.' }, { status: 502 });
  }

  return NextResponse.json({ success: true });
}
