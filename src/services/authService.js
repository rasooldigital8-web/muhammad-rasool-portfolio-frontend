import { apiRequest } from './api.js';

export async function login(email, password) {
  const response = await apiRequest('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

  if (response.token) {
    localStorage.setItem('portfolio_auth_token', response.token);
  }

  return response;
}

export async function register(name, email, password) {
  const response = await apiRequest('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  });

  if (response.token) {
    localStorage.setItem('portfolio_auth_token', response.token);
  }

  return response;
}

export async function getProfile() {
  return apiRequest('/api/auth/profile');
}