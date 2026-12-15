const API_BASE = import.meta.env.VITE_API_BASE || '/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(errText || `Request failed with ${res.status}`);
  }
  return res.json();
}

export const api = {
  getHome: () => request('/portfolio/'),
  getAbout: () => request('/about/'),
  getEducation: () => request('/education/'),
  getProjects: () => request('/projects/'),
  getProjectDetail: (slug) => request(`/projects/${slug}/`),
  getExperience: () => request('/experience/'),
  getExpertise: () => request('/expertise/'),
  submitContact: (payload) =>
    request('/contact/', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  askAssistant: (query) =>
    request('/assistant/', {
      method: 'POST',
      body: JSON.stringify({ query }),
    }),
  getStudioStatus: () => request('/studio/status/'),
  trainSlm: () => request('/studio/train/', { method: 'POST' }),
  addKnowledge: (payload) =>
    request('/studio/knowledge/', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  deleteKnowledge: (id) =>
    request(`/studio/knowledge/${id}/`, {
      method: 'DELETE',
    }),
  addProject: (payload) =>
    request('/studio/projects/', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
