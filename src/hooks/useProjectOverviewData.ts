import { useState, useEffect } from 'react';
import { getProjects } from '../services/projectService';
import { getCities } from '../services/dashboardService';

export function useProjectOverviewData() {
  const [projectsData, setProjectsData] = useState<any[]>([]);
  const [citiesData, setCitiesData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projects, cities] = await Promise.all([
          getProjects(),
          getCities(),
        ]);

        setProjectsData(projects as any[]);
        setCitiesData(cities as any[]);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { projectsData, citiesData, loading, error };
}