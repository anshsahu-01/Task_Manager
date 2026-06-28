import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL?.trim() || 'http://localhost:5000/api';

export const http = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});
