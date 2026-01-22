import { TimelineEvent, TimelineEventType, Severity } from "../types/request";

const technicians = [
  "Rahul Verma",
  "Amit Singh",
  "Neeraj Kumar",
  "Suresh Yadav",
  "Auto System"
];

const rand = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

export function generateTimeline(
  baseDate: Date,
  severity: Severity,
  shouldResolve: boolean = true
): {
  timeline: TimelineEvent[];
  resolvedAt?: string;
  actualResolutionHours?: number;
  slaHours: number;
  slaBreached: boolean;
} {
  const slaMap = {
    LOW: 72,
    MEDIUM: 48,
    HIGH: 24,
    CRITICAL: 8,
    URGENT: 8
  };

  const slaHours = slaMap[severity];
  let current = new Date(baseDate);

  const timeline: TimelineEvent[] = [];

  const push = (type: TimelineEventType, hoursLater: number, remarks: string) => {
    current = new Date(current.getTime() + hoursLater * 60 * 60 * 1000);
    timeline.push({
      type,
      timestamp: current.toISOString(),
      by: technicians[rand(0, technicians.length - 1)],
      remarks
    });
  };

  push("REPORTED", 0, "Issue reported from site");
  push("ACKNOWLEDGED", rand(1, 2), "Request acknowledged");
  push("ASSIGNED", rand(1, 3), "Technician assigned");
  push("IN_PROGRESS", rand(2, 6), "Repair work started");

  const willEscalate = severity === "HIGH" || severity === "CRITICAL";

  if (willEscalate && Math.random() > 0.4) {
    push("ESCALATED", rand(2, 6), "Escalated due to delay");
  }

  let resolvedAt: string | undefined;
  let actualResolutionHours: number | undefined;

  if (shouldResolve) {
    const resolutionDelay = rand(
      severity === "CRITICAL" || severity === "URGENT" ? 6 : 12,
      severity === "LOW" ? 96 : 48
    );

    push("RESOLVED", resolutionDelay, "Issue resolved");

    const reportedAt = timeline[0].timestamp;
    resolvedAt = timeline[timeline.length - 1].timestamp;

    actualResolutionHours =
      (new Date(resolvedAt).getTime() - new Date(reportedAt).getTime()) /
      (1000 * 60 * 60);
  }

  return {
    timeline,
    resolvedAt,
    actualResolutionHours: actualResolutionHours ? Math.round(actualResolutionHours) : undefined,
    slaHours,
    slaBreached: actualResolutionHours ? actualResolutionHours > slaHours : false
  };
}