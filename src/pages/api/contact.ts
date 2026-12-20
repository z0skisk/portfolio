import type { APIRoute } from 'astro';
import { Resend } from 'resend';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(3, '1 d'),
  prefix: 'contact',
});

export const prerender = false;

function jsonResponse(payload: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export const POST: APIRoute = async ({ request }) => {
  const resend = new Resend(import.meta.env.RESEND_API_KEY);

  let body: Record<string, string>;
  try {
    const ct = request.headers.get('content-type') ?? '';
    if (ct.includes('application/json')) {
      body = await request.json();
    } else {
      const fd = await request.formData();
      body = Object.fromEntries([...fd.entries()].map(([k, v]) => [k, String(v)]));
    }
  } catch {
    return jsonResponse({ error: 'invalid request body' }, 400);
  }

  const { name, email, message, website, 'cf-turnstile-response': turnstileToken } = body;

  // Honeypot check
  if (website) {
    return jsonResponse({ ok: true }, 200);
  }

  // Cloudflare Turnstile Verification
  if (!turnstileToken) {
    return jsonResponse({ error: 'Please complete the security check.' }, 400);
  }

  try {
    const verifyResponse = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        secret: import.meta.env.TURNSTILE_SECRET_KEY ?? '',
        response: turnstileToken,
      }),
    });

    const verifyData = await verifyResponse.json();
    if (!verifyData.success) {
      return jsonResponse({ error: 'Security check failed. Please try again.' }, 403);
    }
  } catch {
    return jsonResponse({ error: 'Unable to verify security check. Please try again.' }, 502);
  }

  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'anonymous';
    const { success } = await ratelimit.limit(ip);
    if (!success) {
      return jsonResponse({ error: 'Too many messages today. Try again tomorrow.' }, 429);
    }
  } catch {
    return jsonResponse({ error: 'Service temporarily unavailable. Please try again.' }, 503);
  }

  if (!name || !email || !message) {
    return jsonResponse({ error: 'missing fields' }, 422);
  }

  try {
    const { error } = await resend.emails.send({
      from: 'portfolio <noreply@zoskisk.com>',
      to: 'contact@zoskisk.com',
      replyTo: email,
      subject: `message from ${name}`,
      text: `from: ${name}\nemail: ${email}\n\n${message}`,
    });

    if (error) {
      return jsonResponse({ error: error.message }, 500);
    }
  } catch {
    return jsonResponse({ error: 'Failed to send message. Please try again.' }, 500);
  }

  // Auto-reply (best-effort so main message delivery still succeeds)
  try {
    const hour = (new Date().getUTCHours() + 7) % 24;
    let greeting = 'Hi';
    if (hour >= 5 && hour < 12) greeting = 'Good morning';
    else if (hour >= 12 && hour < 18) greeting = 'Good afternoon';
    else greeting = 'Good evening';

    await resend.emails.send({
      from: 'Khoa Ngo <noreply@zoskisk.com>',
      to: email,
      subject: 'Thank You for Your Message',
      text: `${greeting} ${name},\n\nI've received your message and will get back to you as soon as possible.\n\nBest regards,\nKhoa Ngo / ZSK`,
    });
  } catch {
    // ignore auto-reply failure
  }

  return jsonResponse({ ok: true }, 200);
};
