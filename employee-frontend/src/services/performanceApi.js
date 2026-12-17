import axios from 'axios';
import { cachedFetch, invalidateCacheByPrefix } from './apiCache';

const isExtension =
  typeof window !== 'undefined' && window.location.protocol === 'chrome-extension:';

const api = axios.create({
  baseURL:
    import.meta.env.VITE_PERFORMANCE_API_BASE_URL ||
    (isExtension
      ? 'http://localhost:8080/api/performance'
      : 'https://employee-management-extension-rne2.onrender.com/api/performance'),
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 60000,
});

export const performanceApi = {
  submitReview: async (payload) => {
    const response = await api.post('/reviews', payload);
    invalidateCacheByPrefix('performance:');
    return response.data;
  },

  getEmployeePerformance: async (employeeId, options = {}) => {
    return cachedFetch(
      `performance:employee:${employeeId}`,
      async () => {
        const response = await api.get(`/employees/${employeeId}`);
        return response.data;
      },
      options
    );
  },

  getAnalytics: async (options = {}) => {
    return cachedFetch(
      'performance:analytics',
      async () => {
        const response = await api.get('/analytics');
        return response.data;
      },
      options
    );
  },

  getDepartmentPerformance: async (options = {}) => {
    return cachedFetch(
      'performance:departments',
      async () => {
        const response = await api.get('/departments');
        return response.data;
      },
      options
    );
  },

  compareEmployees: async (employeeIds = []) => {
    const params = employeeIds.length > 0 ? { employeeIds: employeeIds.join(',') } : {};
    const response = await api.get('/compare', { params });
    return response.data;
  },
};

