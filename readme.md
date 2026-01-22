🛰️ Multi-Location Project Management Dashboard

A React + TypeScript dashboard for managing industrial projects across multiple locations in India, including power gensets, antennas, cooling systems, shelters, and other critical infrastructure.

The system is designed to work with mock data first and transition seamlessly to real APIs later, without refactoring UI logic.

🚀 Key Features

📊 Project-level dashboard cards (Urgent / Medium / Completed)

🗺️ India map (Leaflet) with city-level markers

🏙️ City-based request listing

🧭 Right-side timeline drawer for every request

⏱️ SLA & severity tracking

🔁 Deterministic mock data (no random mismatches)

🔌 API-ready data architecture

🧱 Projects (Fixed)

The application manages the following projects:

ELTA

HELA

BEDEK

MPR

MALAT

Each project:

Covers at least 3 cities across India

Some projects span 4–5 cities

Has fixed request counts that drive all downstream data

🧭 Application Flow
Login
  ↓
Dashboard
  ↓
Select Project
  ↓
India Map (city markers)
  ↓
Click Marker → City requests shown (right panel)
  ↓
Click Request → Timeline drawer opens (right side)
  ↓
“Project Data” → /location/:CITY page

🗺️ Routing
Route	Description
/	Dashboard
/location/:CITY	City-level detailed overview

Routing is case-safe (/location/amritsar, /location/AMRITSAR, etc.).

📊 Dashboard Cards — Source of Truth

If a project card shows:

5 Urgent, 11 Medium, 7 Completed


Then the mock data must contain exactly:

5 requests with severity = URGENT

11 requests with severity = MEDIUM

7 requests with status = RESOLVED

⚠️ No UI component recalculates counts.
Everything flows from data definitions.

🧠 Data Architecture (Critical)
projectStats.ts
   ↓
requestFactory.ts
   ↓
mockProjectsData.ts
   ↓
mockLocationData.ts
   ↓
UI (Dashboard / LocationOverview / Timeline)

Principles

✅ Single source of truth

❌ No duplicated city definitions

❌ No hardcoded JSX data

✅ Deterministic mock generation

✅ API-compatible contracts

📁 Important Files
src/
├─ data/
│  ├─ projectStats.ts        # Project counts + cities
│  ├─ mockProjectsData.ts    # Project-level generated data
│  └─ mockLocationData.ts    # City-level derived data
│
├─ types/
│  └─ request.ts             # Shared domain types
│
├─ utils/
│  ├─ timelineGenerator.ts   # Day/hour-based timeline creation
│  └─ requestFactory.ts      # Deterministic request generation
│
├─ pages/
│  ├─ NewDashboard.tsx
│  └─ LocationOverview.tsx

🧾 Request Model (Final)

Every request always contains:

Request {
  id: number
  title: string
  system: string
  city: string
  project: string

  status: OPEN | IN_PROGRESS | ESCALATED | RESOLVED | DELAYED | UNAVAILABLE
  severity: LOW | MEDIUM | HIGH | CRITICAL

  reportedAt: string
  resolvedAt?: string

  slaHours: number
  actualResolutionHours?: number
  slaBreached: boolean

  timeline: TimelineEvent[]   // ALWAYS PRESENT
}

⏱️ Timeline Rules

Every request has a non-empty timeline

Events are day + hour based

Chronologically ordered

Minimum events:
REPORTED
ACKNOWLEDGED
ASSIGNED
WORK_STARTED
(optional) ESCALATED
RESOLVED


Used by the right-side timeline drawer.

🚨 Severity & SLA Mapping
Severity	SLA (Hours)
LOW	72
MEDIUM	48
HIGH	24
CRITICAL	8

slaBreached is auto-computed

Used for coloring, alerts, and future analytics

🧩 Location Overview Page

Each city page combines:

Zones & machine grids

System failure tables

DG running stats

Transmission data

Shipment / inventory

Daily activity reports

All data comes from mockLocationData.ts.

🛡️ Stability Guarantees

❌ No .map() on undefined

❌ No optional timelines

❌ No UI-level mock data

✅ Safe rendering without defensive hacks

🔮 Future-Ready

This setup supports:

Easy API integration

SLA breach heatmaps

Timeline analytics

Severity-based map coloring

Escalation dashboards

🧠 One-Line Summary

A deterministic, API-ready React dashboard for managing multi-location industrial projects with full timeline, SLA, and severity tracking.