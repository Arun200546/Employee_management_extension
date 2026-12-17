import axios from 'axios';
import { cachedFetch, invalidateCacheByPrefix } from './apiCache';

const isExtension =
  typeof window !== 'undefined' && window.location.protocol === 'chrome-extension:';

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL ||
    (isExtension
      ? 'http://localhost:8080/api/employees'
      : 'https://employee-management-extension-rne2.onrender.com/api/employees'),
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 60000,
});

export function extractApiError(error) {
  const data = error?.response?.data;
  if (data) {
    return {
      message: data.message || 'Request failed',
      validationErrors: data.validationErrors || {},
      status: data.status || error.response.status,
    };
  }
  return {
    message: error?.message || 'Unable to connect to the server',
    validationErrors: {},
    status: 0,
  };
}

export const employeeApi = {
  getAll: async (params = {}, options = {}) => {
    const query = {};
    if (params.department) query.department = params.department;
    if (params.status) query.status = params.status;
    const key = `employees:list:${query.department || 'all'}:${query.status || 'all'}`;
    return cachedFetch(
      key,
      async () => {
        const response = await api.get('', { params: query });
        return response.data;
      },
      options
    );
  },

  getById: async (id, options = {}) => {
    return cachedFetch(
      `employees:detail:${id}`,
      async () => {
        const response = await api.get(`/${id}`);
        return response.data;
      },
      options
    );
  },

  create: async (payload) => {
    const response = await api.post('', payload);
    invalidateCacheByPrefix('employees:');
    invalidateCacheByPrefix('performance:');
    return response.data;
  },

  update: async (id, payload) => {
    const response = await api.put(`/${id}`, payload);
    invalidateCacheByPrefix('employees:');
    invalidateCacheByPrefix('performance:');
    return response.data;
  },

  remove: async (id) => {
    await api.delete(`/${id}`);
    invalidateCacheByPrefix('employees:');
    invalidateCacheByPrefix('performance:');
  },

  search: async (keyword) => {
    const response = await api.get('/search', {
      params: { keyword: keyword || '' },
    });
    return response.data;
  },

  getStats: async (options = {}) => {
    return cachedFetch(
      'employees:stats',
      async () => {
        const response = await api.get('/stats');
        return response.data;
      },
      options
    );
  },
};

