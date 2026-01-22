import { apiClient } from '../api/apiClient';
import { ENDPOINTS } from '../api/endpoints';

export async function login(credentials: { username: string; password: string }) {
  try {
    return await apiClient.post(ENDPOINTS.AUTH.LOGIN, credentials);
  } catch (error) {
    console.warn('Login API failed:', error);
    throw error; // No mock fallback for authentication
  }
}