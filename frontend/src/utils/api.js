import axios from 'axios';

const api = axios.create({
  baseURL: 'http://3.80.167.113:5000/api', // ✅ Explicitly target backend
});

// Add token to headers if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;

