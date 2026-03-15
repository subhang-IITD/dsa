import api from './api';

export const authService = {
  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    return response.data;
  },

  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    return response.data;
  },

  logout: async () => {
    await api.post('/auth/logout');
    localStorage.removeItem('token');
  },

  getCurrentUser: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },
};

export const organizationService = {
  getAll: async () => {
    const response = await api.get('/organizations');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/organizations/${id}`);
    return response.data;
  },

  create: async (orgData) => {
    const response = await api.post('/organizations', orgData);
    return response.data;
  },

  update: async (id, orgData) => {
    const response = await api.put(`/organizations/${id}`, orgData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/organizations/${id}`);
    return response.data;
  },

  getMembers: async (id) => {
    const response = await api.get(`/organizations/${id}/members`);
    return response.data;
  },

  inviteUser: async (id, inviteData) => {
    const response = await api.post(`/organizations/${id}/invite`, inviteData);
    return response.data;
  },
};

export const subscriptionService = {
  get: async (organizationId) => {
    const response = await api.get(`/subscriptions/${organizationId}`);
    return response.data;
  },

  create: async (organizationId, planData) => {
    const response = await api.post(`/subscriptions/${organizationId}`, planData);
    return response.data;
  },

  update: async (organizationId, subscriptionId, updateData) => {
    const response = await api.put(`/subscriptions/${organizationId}/${subscriptionId}`, updateData);
    return response.data;
  },

  cancel: async (organizationId, subscriptionId) => {
    const response = await api.post(`/subscriptions/${organizationId}/${subscriptionId}/cancel`);
    return response.data;
  },
};
