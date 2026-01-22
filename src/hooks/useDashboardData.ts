import { useState, useEffect } from 'react';
import { getServiceRequestKPIs, getServiceRequests, getCities, getSystems } from '../services/dashboardService';
import { getProjects } from '../services/projectService';

export function useDashboardData() {
  const [kpisData, setKpisData] = useState<any>(null);
  const [serviceRequestsData, setServiceRequestsData] = useState<any[]>([]);
  const [projectsData, setProjectsData] = useState<any[]>([]);
  const [locationsData, setLocationsData] = useState<any[]>([]);
  const [systemsData, setSystemsData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [kpis, requests, projects, cities, systems] = await Promise.all([
          getServiceRequestKPIs(),
          getServiceRequests(),
          getProjects(),
          getCities(),
          getSystems(),
        ]);

        setKpisData(kpis);
        setServiceRequestsData(requests as any[]);
        setProjectsData(projects as any[]);
        setLocationsData(cities as any[]);
        setSystemsData(systems as any[]);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return {
    kpisData,
    serviceRequestsData,
    projectsData,
    locationsData,
    systemsData,
    loading,
    error
  };
}