import { apiRequest } from './api.js';

export async function getProjects() {
  const response = await apiRequest('/api/projects');
  return (response.data || []).map(normalizeProject);
}

export async function createProject(project) {
  const response = await apiRequest('/api/projects', {
    method: 'POST',
    body: JSON.stringify(normalizeProject(project)),
  });
  return normalizeProject(response.data);
}

export async function updateProject(id, project) {
  const response = await apiRequest(`/api/projects/${id}`, {
    method: 'PUT',
    body: JSON.stringify(normalizeProject(project)),
  });
  return normalizeProject(response.data);
}

export async function deleteProject(id) {
  return apiRequest(`/api/projects/${id}`, { method: 'DELETE' });
}

function normalizeProject(project) {
  return {
    ...project,
    id: project.id || project._id,
    label: project.label || 'View project ↗',
    accent: project.accent || 'purple',
    link: project.link || project.href || '',
  };
}