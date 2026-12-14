import { apiRequest } from './api.js';

export async function getServices() {
  const response = await apiRequest('/api/services');
  return (response.data || []).map(normalizeService);
}

export async function createService(service) {
  const response = await apiRequest('/api/services', {
    method: 'POST',
    body: JSON.stringify(normalizeService(service)),
  });
  return normalizeService(response.data);
}

export async function updateService(id, service) {
  const response = await apiRequest(`/api/services/${id}`, {
    method: 'PUT',
    body: JSON.stringify(normalizeService(service)),
  });
  return normalizeService(response.data);
}

export async function deleteService(id) {
  return apiRequest(`/api/services/${id}`, { method: 'DELETE' });
}

function normalizeService(service) {
  return { ...service, id: service.id || service._id };
}
