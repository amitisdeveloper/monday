import { apiClient } from '../api/apiClient';
import { ENDPOINTS } from '../api/endpoints';
import { LOCATION_DATA } from '../data/mockLocationData';

export async function getServiceRequests() {
  try {
    return await apiClient.get(ENDPOINTS.DASHBOARD.SERVICE_REQUESTS);
  } catch (error) {
    console.warn('API failed, falling back to mock data:', error);
    const { default: data } = await import('../../backend/db/service_requests.json');
    return data;
  }
}

export async function getServiceRequestKPIs() {
  try {
    return await apiClient.get(ENDPOINTS.DASHBOARD.SERVICE_REQUEST_KPIS);
  } catch (error) {
    console.warn('API failed, falling back to mock data:', error);
    // Mock KPIs - you may need to adjust based on actual structure
    return {
      total: 150,
      open: 45,
      closed: 105,
      overdue: 10
    };
  }
}

export async function getCities() {
  try {
    return await apiClient.get(ENDPOINTS.DASHBOARD.CITIES);
  } catch (error) {
    console.warn('API failed, falling back to mock data:', error);
    return Object.values(LOCATION_DATA);
  }
}

export async function getSystems() {
  try {
    return await apiClient.get(ENDPOINTS.DASHBOARD.SYSTEMS);
  } catch (error) {
    console.warn('API failed, falling back to mock data:', error);
    const { default: data } = await import('../../backend/db/systems.json');
    return data;
  }
}