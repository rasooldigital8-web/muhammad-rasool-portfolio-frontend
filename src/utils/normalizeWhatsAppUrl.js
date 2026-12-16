const DEFAULT_WHATSAPP_URL = 'https://wa.me/923350720157';

export function normalizeWhatsAppUrl(value) {
  if (!value) return DEFAULT_WHATSAPP_URL;

  const trimmed = String(value).trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;

  let digits = trimmed.replace(/\D/g, '');
  if (digits.startsWith('0')) digits = `92${digits.slice(1)}`;
  if (!digits.startsWith('92') && digits.length === 10) digits = `92${digits}`;

  return digits ? `https://wa.me/${digits}` : DEFAULT_WHATSAPP_URL;
}
