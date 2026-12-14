import { apiRequest } from './api.js';

export function getSettings() {
  return apiRequest('/api/settings').then((response) => response.data || {});
}

export async function updateSettings(settings) {
  const response = await apiRequest('/api/settings', {
    method: 'PUT',
    body: JSON.stringify(settings),
  });
  return response.data;
}
