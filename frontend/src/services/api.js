import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_URL?.replace(/\/+$/, '') || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Normalizes Axios errors into user-friendly error objects without exposing internal stack traces.
 */
export const parseApiError = (error) => {
  if (error.response) {
    const { status, data } = error.response;
    return {
      status,
      message: data?.message || 'Request failed. Please verify your input and try again.',
      fieldErrors: data?.errors || {},
    };
  }

  if (error.code === 'ECONNABORTED') {
    return {
      status: 408,
      message: 'The server took too long to respond. Please try again.',
      fieldErrors: {},
    };
  }

  return {
    status: 0,
    message:
      'Unable to connect to the backend server. Please ensure Express and MongoDB are running.',
    fieldErrors: {},
  };
};

export const studentService = {
  getAll: async (params = {}) => {
    const response = await api.get('/students', { params });
    return response.data;
  },

  getStats: async () => {
    const response = await api.get('/students/stats');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/students/${id}`);
    return response.data;
  },

  create: async (studentData) => {
    const response = await api.post('/students', studentData);
    return response.data;
  },

  update: async (id, studentData) => {
    const response = await api.put(`/students/${id}`, studentData);
    return response.data;
  },

  remove: async (id) => {
    const response = await api.delete(`/students/${id}`);
    return response.data;
  },

  checkHealth: async () => {
    const response = await api.get('/health');
    return response.data;
  },
};

export { API_BASE_URL };
export default api;
