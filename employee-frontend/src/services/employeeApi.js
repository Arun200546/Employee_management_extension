import axios from 'axios';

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
  getAll: async (params = {}) => {
    const query = {};
    if (params.department) query.department = params.department;
    if (params.status) query.status = params.status;
    const response = await api.get('', { params: query });
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/${id}`);
    return response.data;
  },

  create: async (payload) => {
    const response = await api.post('', payload);
    return response.data;
  },

  update: async (id, payload) => {
    const response = await api.put(`/${id}`, payload);
    return response.data;
  },

  remove: async (id) => {
    await api.delete(`/${id}`);
  },

  search: async (keyword) => {
    const response = await api.get('/search', {
      params: { keyword: keyword || '' },
    });
    return response.data;
  },

  getStats: async () => {
    const response = await api.get('/stats');
    return response.data;
  },
};

