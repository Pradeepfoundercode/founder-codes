import axios from 'axios';

const apiInstance = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL || 'https://backend.foundercodes.com',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiInstance;
