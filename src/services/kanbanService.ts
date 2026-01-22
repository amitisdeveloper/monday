import { apiClient } from '../api/apiClient';
import { ENDPOINTS } from '../api/endpoints';

export async function updateComplaintStatus(id: string, status: any) {
  try {
    return await apiClient.patch(ENDPOINTS.KANBAN.COMPLAINT_STATUS(id), { status });
  } catch (error) {
    console.warn('Update complaint status API failed:', error);
    throw error; // No mock fallback for updates
  }
}