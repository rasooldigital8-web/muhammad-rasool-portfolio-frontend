import { apiRequest } from './api.js';

export async function getInquiries() {
  const response = await apiRequest('/api/inquiries');
  return (response.data || []).map(normalizeInquiry);
}

export async function updateInquiryStatus(id, status) {
  const response = await apiRequest(`/api/inquiries/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
  return normalizeInquiry(response.data);
}

export async function deleteInquiry(id) {
  return apiRequest(`/api/inquiries/${id}`, { method: 'DELETE' });
}

function normalizeInquiry(inquiry) {
  return { ...inquiry, id: inquiry.id || inquiry._id };
}
