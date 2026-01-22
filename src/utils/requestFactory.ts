import { Request, RequestStatus, Severity } from "../types/request";
import { generateTimeline } from "./timelineGenerator";

const systems = ["DG", "Cooling", "Power", "Antenna", "Valve"];

export function generateProjectRequests(
  projectName: string,
  stats: { total: number; urgent: number; medium: number; completed: number; cities: string[] },
  startId = 1
): Request[] {
  const requests: Request[] = [];
  let id = startId;

  // Generate urgent requests
  for (let i = 0; i < stats.urgent; i++) {
    const baseDate = new Date();
    baseDate.setDate(baseDate.getDate() - (i % 10));
    const timelineData = generateTimeline(baseDate, "URGENT", false); // Not resolved
    const site = stats.cities[Math.floor(Math.random() * stats.cities.length)];

    requests.push({
      id: id++,
      title: `${systems[i % systems.length]} Urgent Fault ${i + 1}`,
      system: systems[i % systems.length],
      site,

      status: "IN_PROGRESS",
      severity: "URGENT",

      reportedAt: timelineData.timeline[0].timestamp,
      resolvedAt: timelineData.resolvedAt,

      slaHours: timelineData.slaHours,
      actualResolutionHours: timelineData.actualResolutionHours,
      slaBreached: timelineData.slaBreached,

      timeline: timelineData.timeline
    });
  }

  // Generate medium requests
  for (let i = 0; i < stats.medium; i++) {
    const baseDate = new Date();
    baseDate.setDate(baseDate.getDate() - ((stats.urgent + i) % 10));
    const timelineData = generateTimeline(baseDate, "MEDIUM", false);
    const site = stats.cities[Math.floor(Math.random() * stats.cities.length)];

    requests.push({
      id: id++,
      title: `${systems[(stats.urgent + i) % systems.length]} Medium Fault ${i + 1}`,
      system: systems[(stats.urgent + i) % systems.length],
      site,

      status: "IN_PROGRESS",
      severity: "MEDIUM",

      reportedAt: timelineData.timeline[0].timestamp,
      resolvedAt: timelineData.resolvedAt,

      slaHours: timelineData.slaHours,
      actualResolutionHours: timelineData.actualResolutionHours,
      slaBreached: timelineData.slaBreached,

      timeline: timelineData.timeline
    });
  }

  // Generate completed requests
  for (let i = 0; i < stats.completed; i++) {
    const severity: Severity = ["LOW", "HIGH", "CRITICAL"][i % 3] as Severity; // Exclude URGENT and MEDIUM
    const baseDate = new Date();
    baseDate.setDate(baseDate.getDate() - ((stats.urgent + stats.medium + i) % 10));
    const timelineData = generateTimeline(baseDate, severity, true);
    const site = stats.cities[Math.floor(Math.random() * stats.cities.length)];

    requests.push({
      id: id++,
      title: `${systems[(stats.urgent + stats.medium + i) % systems.length]} Completed Fault ${i + 1}`,
      system: systems[(stats.urgent + stats.medium + i) % systems.length],
      site,

      status: "RESOLVED",
      severity,

      reportedAt: timelineData.timeline[0].timestamp,
      resolvedAt: timelineData.resolvedAt,

      slaHours: timelineData.slaHours,
      actualResolutionHours: timelineData.actualResolutionHours,
      slaBreached: timelineData.slaBreached,

      timeline: timelineData.timeline
    });
  }

  // Generate remaining requests
  const remaining = stats.total - stats.urgent - stats.medium - stats.completed;
  for (let i = 0; i < remaining; i++) {
    const severity: Severity = ["LOW", "HIGH", "CRITICAL"][i % 3] as Severity; // Exclude URGENT and MEDIUM
    const baseDate = new Date();
    baseDate.setDate(baseDate.getDate() - ((stats.urgent + stats.medium + stats.completed + i) % 10));
    const timelineData = generateTimeline(baseDate, severity, false); // Not resolved
    const site = stats.cities[Math.floor(Math.random() * stats.cities.length)];

    requests.push({
      id: id++,
      title: `${systems[(stats.urgent + stats.medium + stats.completed + i) % systems.length]} Fault ${i + 1}`,
      system: systems[(stats.urgent + stats.medium + stats.completed + i) % systems.length],
      site,

      status: "OPEN",
      severity,

      reportedAt: timelineData.timeline[0].timestamp,
      resolvedAt: timelineData.resolvedAt,

      slaHours: timelineData.slaHours,
      actualResolutionHours: timelineData.actualResolutionHours,
      slaBreached: timelineData.slaBreached,

      timeline: timelineData.timeline
    });
  }

  return requests;
}

export function generateRequests(
  count: number,
  startId = 1
): Request[] {
  return Array.from({ length: count }).map((_, i) => {
    const severity: Severity[] = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];
    const sev = severity[i % 4];

    const baseDate = new Date();
    baseDate.setDate(baseDate.getDate() - (i % 10));

    const timelineData = generateTimeline(baseDate, sev);

    return {
      id: startId + i,
      title: `${systems[i % systems.length]} Fault ${i + 1}`,
      system: systems[i % systems.length],
      site: "UNKNOWN", // Placeholder

      status: "RESOLVED",
      severity: sev,

      reportedAt: timelineData.timeline[0].timestamp,
      resolvedAt: timelineData.resolvedAt,

      slaHours: timelineData.slaHours,
      actualResolutionHours: timelineData.actualResolutionHours,
      slaBreached: timelineData.slaBreached,

      timeline: timelineData.timeline
    };
  });
}