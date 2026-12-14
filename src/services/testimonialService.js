import { apiRequest } from './api.js';

export async function getTestimonials() {
  const response = await apiRequest('/api/testimonials');
  return (response.data || []).map(normalizeTestimonial);
}

export async function createTestimonial(testimonial) {
  const response = await apiRequest('/api/testimonials', {
    method: 'POST',
    body: JSON.stringify(testimonial),
  });
  return normalizeTestimonial(response.data);
}

export async function updateTestimonial(id, testimonial) {
  const response = await apiRequest(`/api/testimonials/${id}`, {
    method: 'PUT',
    body: JSON.stringify(testimonial),
  });
  return normalizeTestimonial(response.data);
}

export async function deleteTestimonial(id) {
  return apiRequest(`/api/testimonials/${id}`, { method: 'DELETE' });
}

function normalizeTestimonial(testimonial) {
  return { ...testimonial, id: testimonial.id || testimonial._id };
}
