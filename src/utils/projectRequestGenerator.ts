export function generateProjectRequests({ name, total, urgent, medium, completed, cities }: { name: string; total: number; urgent: number; medium: number; completed: number; cities: string[] }) {
  const requests = [];
  const statusCounts = {
    ESCALATED: urgent,
    IN_PROGRESS: medium,
    RESOLVED: completed,
    OPEN: total - urgent - medium - completed
  };
  const statuses = Object.keys(statusCounts) as (keyof typeof statusCounts)[];
  let idCounter = 1;
  for (const status of statuses) {
    for (let i = 0; i < statusCounts[status]; i++) {
      const site = cities[Math.floor(Math.random() * cities.length)];
      const request = {
        id: `${name}_SR_${idCounter.toString().padStart(3, '0')}`,
        serviceNo: `${name}_SR_${idCounter.toString().padStart(3, '0')}`,
        issueDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        project: name,
        site,
        primarySystem: "Mock System",
        subSystem: "Mock SubSystem",
        partNo: "MOCK-001",
        primarySystemStatus: "Operational",
        complaintStatus: status,
        fault: `Mock fault for ${status}`
      };
      requests.push(request);
      idCounter++;
    }
  }
  return requests;
}