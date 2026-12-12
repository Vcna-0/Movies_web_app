import axios from 'axios';

const configuredUrl = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, '');

export const api = axios.create({
   baseURL: configuredUrl || (import.meta.env.DEV ? 'http://localhost:3000' : undefined),
});
