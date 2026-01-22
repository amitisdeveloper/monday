import { apiClient } from '../api/apiClient';
import { ENDPOINTS } from '../api/endpoints';
import { MOCK_PROJECTS_DATA } from '../data/mockProjectsData';

export async function getProjects() {
  try {
    return await apiClient.get(ENDPOINTS.PROJECTS);
  } catch (error) {
    console.warn('API failed, falling back to mock data:', error);
    return MOCK_PROJECTS_DATA;
  }
}