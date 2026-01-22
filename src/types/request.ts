export type RequestStatus =
  | "OPEN"
  | "IN_PROGRESS"
  | "ESCALATED"
  | "RESOLVED"
  | "DELAYED"
  | "UNAVAILABLE";

export type Severity =
  | "LOW"
  | "MEDIUM"
  | "HIGH"
  | "CRITICAL"
  | "URGENT";

export type TimelineEventType =
  | "REPORTED"
  | "ACKNOWLEDGED"
  | "ASSIGNED"
  | "IN_PROGRESS"
  | "ESCALATED"
  | "RESOLVED";

export interface TimelineEvent {
  type: TimelineEventType;
  timestamp: string;   // ISO string
  by: string;          // system / technician name
  remarks: string;
}

export interface Request {
  id: number;
  title: string;
  system: string;
  site: string;

  status: RequestStatus;
  severity: Severity;

  reportedAt: string;
  resolvedAt?: string;

  slaHours: number;
  actualResolutionHours?: number;
  slaBreached: boolean;

  timeline: TimelineEvent[];
}