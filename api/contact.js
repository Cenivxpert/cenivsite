const allowedOrigins = new Set(['https://cenivxpert.com', 'https://www.cenivxpert.com', 'https://ceniv.vercel.app']);
const recipient = 'contact@cenivxpert.com';

export async function POST(request) {
  const origin = request.headers.get('origin');
  if (!allowedOrigins.has(origin) && origin !== new URL(request.url).origin) {
    return Response.json({ error: 'Forbidden' }, { status: 403 });
  }
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') {
    return Response.json({ error: 'Unsupported content type' }, { status: 415 });
  }

  let data;
  try {
    const body = await request.text();
    if (body.length > 10000) return Response.json({ error: 'Request too large' }, { status: 413 });
    data = JSON.parse(body);
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 });
  }
  if (!data || typeof data !== 'object') {
    return Response.json({ error: 'Invalid fields' }, { status: 400 });
  }
  if (data.website) return Response.json({ ok: true });

  const { kind } = data;
  const name = typeof data.name === 'string' ? data.name.trim() : '';
  const email = typeof data.email === 'string' ? data.email.trim() : '';
  const subject = typeof data.subject === 'string' ? data.subject.trim() : '';
  const message = typeof data.message === 'string' ? data.message.trim() : '';
  if (
    !['full', 'quick'].includes(kind) ||
    name.length < (kind === 'full' ? 2 : 1) || name.length > 120 ||
    email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    (kind === 'full' && (!subject || subject.length > 120 || /[\r\n]/.test(subject) || message.length < 10 || message.length > 5000))
  ) {
    return Response.json({ error: 'Invalid fields' }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  if (!apiKey || !from) return Response.json({ error: 'Unavailable' }, { status: 503 });

  const details = ['Nom : ' + name, 'Email : ' + email].join('\n');
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: email,
        subject: kind === 'full' ? 'CENIV — ' + subject : 'CENIV — Parlons Affaires',
        text: kind === 'full' ? details + '\n\n' + message : details,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok) return Response.json({ ok: true });
    console.error('Contact email provider status', response.status);
  } catch {
    console.error('Contact email provider did not respond');
  }

  return Response.json({ error: 'Delivery failed' }, { status: 502 });
}
