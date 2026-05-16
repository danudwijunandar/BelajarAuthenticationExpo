import axios from 'axios';
import { getToken } from '../store/token';

const axiosClient = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
});

axiosClient.interceptors.request.use(async (config) => {
  const token = await getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosClient;