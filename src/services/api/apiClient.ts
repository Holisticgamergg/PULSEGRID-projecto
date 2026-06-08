import axios from 'axios';
import { useConexionStore } from '../../store/conexionStore';

export const apiClient = axios.create({
  timeout: 10000,
});

apiClient.interceptors.request.use((config) => {
  const { serverUrl } = useConexionStore.getState();
  config.baseURL = serverUrl;
  return config;
});

