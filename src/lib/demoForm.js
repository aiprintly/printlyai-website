export const EMPTY_FORM = { shop: '', person: '', phone: '', email: '', area: '', message: '' };

// Returns one message per invalid field. The server must validate again and rate-limit.
export function validate(form) {
  const errors = {};
  const phone = form.phone.trim();
  const email = form.email.trim();
  const digits = phone.replace(/\D/g, '');

  if (!form.shop.trim()) errors.shop = 'Enter your shop or business name.';
  if (!form.person.trim()) errors.person = 'Enter a contact person.';
  if (!phone && !email) errors.phone = 'Enter a phone number or an email address.';
  else if (phone && (digits.length < 8 || digits.length > 15)) errors.phone = 'Check the phone number.';
  if (email && !/^\S+@\S+\.\S+$/.test(email)) errors.email = 'Check the email address, for example name@shop.com.';
  return errors;
}

// Sends the request to VITE_DEMO_ENDPOINT. It throws on any failure so the form shows its retry message.
// With no endpoint it also throws, so a live site never claims that a lost request was received.
export async function sendDemoRequest(form) {
  if (import.meta.env.VITE_DEMO_MOCK === 'true') {
    await new Promise((resolve) => setTimeout(resolve, 1200));
    console.info('Demo form is in mock mode. Nothing was sent.');
    return;
  }

  const endpoint = import.meta.env.VITE_DEMO_ENDPOINT;
  if (!endpoint) throw new Error('VITE_DEMO_ENDPOINT is not set.');

  const body = Object.fromEntries(Object.entries(form).map(([key, value]) => [key, value.trim()]));
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`Demo request failed with status ${response.status}.`);
}
