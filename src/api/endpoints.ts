export const ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
  },
  DASHBOARD: {
    SERVICE_REQUESTS: '/dashboard/service-requests',
    SERVICE_REQUEST_KPIS: '/dashboard/service-request-kpis',
    CITIES: '/dashboard/cities',
    SYSTEMS: '/dashboard/systems',
  },
  PROJECTS: '/projects',
  KANBAN: {
    COMPLAINT_STATUS: (id: string) => `/kanban/complaint/${id}/status`,
  },
};