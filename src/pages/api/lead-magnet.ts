import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ request }) => {
  const form = await request.formData();
  const email = String(form.get('email') || '').trim();

  if (!email || !email.includes('@')) {
    return new Response('Invalid email address', { status: 400 });
  }

  console.log('[lead-magnet]', { email });
  // TODO: send to Make/Zapier and trigger email delivery sequence

  return new Response('Success. Check your inbox for the overview link (placeholder flow).', { status: 200 });
};
