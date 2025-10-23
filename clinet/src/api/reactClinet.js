import axios from 'axios';
import { baseUrl } from './baseUrl.js';

const api = axios.create({
  baseURL: baseUrl, 
  withCredentials: true,
});

export default api;
