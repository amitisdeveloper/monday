import { useState, useEffect } from 'react';
import { getServiceRequests } from '../services/dashboardService';

export function useServiceRequests() {
  const [serviceRequestsData, setServiceRequestsData] = useState<any[]>([]);
  const [staffData, setStaffData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [requests, staff] = await Promise.all([
          getServiceRequests(),
          import('../db/staff.json').then(m => m.default)
        ]);

        setServiceRequestsData(requests as any[]);
        setStaffData(staff);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { serviceRequestsData, staffData, loading, error };
}