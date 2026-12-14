import { apiRequest } from './api.js';

export async function submitContact(payload) {
  const normalized = {
    name: String(payload.name || '').trim(),
    email: String(payload.email || '').trim(),
    project: String(payload.project || 'General inquiry').trim(),
    message: String(payload.message || '').trim(),
  };

  return apiRequest('/api/inquiries', {
    method: 'POST',
    body: JSON.stringify(normalized),
  });
}
