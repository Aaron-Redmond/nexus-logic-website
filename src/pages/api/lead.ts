import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ request }) => {
  const form = await request.formData();
  const name = String(form.get('name') || '').trim();
  const email = String(form.get('email') || '').trim();
  const company = String(form.get('company') || '').trim();
  const problem = String(form.get('problem') || '').trim();

  if (!name || !email || !company || !problem || !email.includes('@')) {
    return new Response('Invalid form submission', { status: 400 });
  }

  console.log('[lead]', { name, email, company, problem });
  // TODO: send to Make/Zapier webhook + CRM

  return new Response('Thanks — we received your details and will be in touch shortly.', { status: 200 });
};
