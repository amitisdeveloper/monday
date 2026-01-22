# HELA Backend Routes Summary

## Overview

The HELA backend exposes APIs for the dashboard and project management system. All data is aggregated server-side and returned in frontend-friendly formats.

---

## Folder Structure

```
backend/src/
├── controllers/
│   ├── authController.js           # Authentication logic
│   ├── dashboardController.js      # Legacy dashboard (existing)
│   ├── kanbanController.js         # Kanban operations
│   └── helaController.js           # HELA dashboard operations (NEW)
│
├── repositories/
│   ├── json/
│   │   ├── JsonProjectRepository.js
│   │   ├── JsonLocationRepository.js
│   │   ├── JsonSystemRepository.js (NEW)
│   │   ├── JsonDGRunningRepository.js (NEW)
│   │   ├── JsonShipmentRepository.js (NEW)
│   │   ├── JsonActivityRepository.js
│   │   └── [other repositories...]
│   └── interfaces/
│       └── [interface definitions...]
│
├── routes/
│   ├── auth.routes.js              # /api/auth/*
│   ├── dashboard.routes.js         # /api/dashboard/* (existing)
│   ├── kanban.routes.js            # /api/kanban/*
│   └── hela.routes.js              # /api/dashboard/* & /api/projects/* (NEW)
│
├── app.js                          # Express app setup (UPDATED)
└── server.js                       # Server entry point
```

---

## API Routes

### Authentication Routes
**Prefix:** `/api/auth`

| Method | Endpoint | Controller | Purpose |
|--------|----------|-----------|---------|
| POST | `/login` | authController | User login |

---

### Dashboard Routes (Legacy)
**Prefix:** `/api/dashboard`

| Method | Endpoint | Controller | Purpose |
|--------|----------|-----------|---------|
| GET | `/summary` | dashboardController | KPI summary (tasks-based) |
| GET | `/projects` | dashboardController | Projects with task counts |
| GET | `/status-snapshot` | dashboardController | Task status breakdown |
| GET | `/priority-snapshot` | dashboardController | Task priority breakdown |
| GET | `/team-load` | dashboardController | Staff workload |
| GET | `/recent-activity` | dashboardController | Activity log |
| GET | `/overview` | dashboardController | Comprehensive overview |
| GET | `/kpi-summary` | dashboardController | Detailed KPI data |

---

### HELA Dashboard Routes (NEW)
**Prefix:** `/api/dashboard`

| Method | Endpoint | Controller | Purpose | Response |
|--------|----------|-----------|---------|----------|
| GET | `/kpis` | helaController | KPI metrics | Total/operational projects, systems, DGs, shipments |
| GET | `/cities` | helaController | Location details | All locations with system/DG/shipment stats |
| GET | `/recent-activity` | helaController | Activity log | Last 10 activities (or ?limit=N) |
| GET | `/systems` | helaController | System overview | Systems by status/type, avg uptime |
| GET | `/dg-status` | helaController | DG metrics | Power capacity, utilization, alerts |
| GET | `/shipments` | helaController | Shipment summary | Shipments by status/priority, alerts |

**Query Parameters:**
- `/recent-activity?limit=5` - Custom limit (default 10)

---

### Projects Routes (NEW)
**Prefix:** `/api/projects`

| Method | Endpoint | Controller | Purpose | Response |
|--------|----------|-----------|---------|----------|
| GET | `/` | helaController | All projects | Projects with locations, systems, DGs |

---

### Kanban Routes
**Prefix:** `/api/kanban`

| Method | Endpoint | Controller | Purpose |
|--------|----------|-----------|---------|
| GET | `/complaints` | kanbanController | List complaints |

---

## Request/Response Examples

### GET /api/dashboard/kpis
```bash
curl http://localhost:3001/api/dashboard/kpis
```
**Response:** KPI summary object

### GET /api/dashboard/cities
```bash
curl http://localhost:3001/api/dashboard/cities
```
**Response:** Array of location objects with metrics

### GET /api/dashboard/recent-activity
```bash
curl http://localhost:3001/api/dashboard/recent-activity?limit=5
```
**Response:** Array of activity objects (5 most recent)

### GET /api/projects
```bash
curl http://localhost:3001/api/projects
```
**Response:** Array of project objects with details

---

## Controller Architecture

### HelaController
**Filename:** `src/controllers/helaController.js`

**Constructor Parameters:**
```javascript
constructor(
  projectRepository,        // JsonProjectRepository
  locationRepository,       // JsonLocationRepository
  systemRepository,         // JsonSystemRepository
  dgRunningRepository,      // JsonDGRunningRepository
  shipmentRepository,       // JsonShipmentRepository
  activityRepository        // JsonActivityRepository
)
```

**Methods:**
- `getKpis(req, res)` - Dashboard KPI metrics
- `getCities(req, res)` - Locations with system/DG data
- `getRecentActivity(req, res)` - Activity log
- `getProjects(req, res)` - Projects with details
- `getSystemsOverview(req, res)` - Infrastructure systems
- `getDGStatus(req, res)` - Diesel generators
- `getShipmentsSummary(req, res)` - Logistics tracking

---

## Data Flow

```
Frontend Request
        ↓
    Express Route
        ↓
    HelaController Method
        ↓
    Repository Queries (async)
        ↓
    Data Aggregation/Transformation
        ↓
    JSON Response (frontend-friendly format)
        ↓
    Frontend Display
```

### Example: /api/dashboard/kpis

1. **Request:** GET `/api/dashboard/kpis`
2. **Route Handler:** `router.get('/kpis', (req, res) => controller.getKpis(req, res))`
3. **Controller:** `getKpis()` method:
   - Calls `projectRepository.findAll()`
   - Calls `locationRepository.findAll()`
   - Calls `systemRepository.findAll()`
   - Calls `dgRunningRepository.findAll()`
   - Calls `shipmentRepository.findAll()`
   - Calls `activityRepository.findAll()`
4. **Aggregation:** Counts, filters by status, calculates metrics
5. **Response:** Structured KPI object with:
   - Total counts
   - Breakdown by status
   - Critical alerts
6. **Frontend:** Uses data to update dashboard UI

---

## Data Aggregation Examples

### KPI Calculation
```javascript
const operationalProjects = projects.filter(p => p.status === 'operational').length
const runningDGSets = dgSets.filter(dg => dg.status === 'running').length
const pendingShipments = shipments.filter(s => s.status === 'pending' || s.status === 'in_transit').length
```

### City Details Assembly
```javascript
const projectLocations = locations.filter(l => l.projectId === location.projectId)
const locationSystems = systems.filter(s => s.locationId === location.id)
const avgUptime = locationSystems.length > 0
  ? (locationSystems.reduce((sum, s) => sum + s.uptime, 0) / locationSystems.length)
  : 0
```

### Power Capacity Calculation
```javascript
const totalCapacity = dgSets.reduce((sum, dg) => sum + parseInt(dg.powerOutput), 0)
const currentOutput = dgSets.reduce((sum, dg) => {
  const capacity = parseInt(dg.powerOutput)
  const load = (dg.loadPercentage / 100) * capacity
  return sum + load
}, 0)
```

---

## Integration with Frontend

### Dashboard Component
```typescript
// src/pages/Dashboard.tsx

useEffect(() => {
  const fetchAllData = async () => {
    const [kpis, cities, activity, projects] = await Promise.all([
      fetch('http://localhost:3001/api/dashboard/kpis').then(r => r.json()),
      fetch('http://localhost:3001/api/dashboard/cities').then(r => r.json()),
      fetch('http://localhost:3001/api/dashboard/recent-activity').then(r => r.json()),
      fetch('http://localhost:3001/api/projects').then(r => r.json()),
    ])
    
    setKpiData(kpis)
    setCities(cities)
    setRecentActivity(activity)
    setProjects(projects)
  }
  
  fetchAllData()
}, [])
```

---

## No Raw Exposure Policy

✅ **Aggregated Data**
```json
{
  "totalProjects": 5,
  "operationalProjects": 4,
  "partialProjects": 1
}
```

❌ **Raw JSON (NOT sent)**
```json
[
  { "id": "HELA-001", "name": "ANTENNA A", "status": "operational" },
  { "id": "HELA-002", "name": "POWER SYSTEM", "status": "operational" }
]
```

---

## Performance Characteristics

- **Response Time:** < 100ms (all data in memory)
- **Data Size:** < 5KB per response (minimal payload)
- **Aggregation:** Server-side (reduces frontend work)
- **Caching:** None (JSON files are small)
- **Pagination:** None required (small dataset)

---

## Adding New Routes

To add a new dashboard route:

1. **Add method to HelaController:**
   ```javascript
   async getNewMetric(req, res) {
     try {
       // Use repositories to fetch/aggregate data
       res.json(result)
     } catch (error) {
       res.status(500).json({ error: 'Failed to fetch metric' })
     }
   }
   ```

2. **Add route in hela.routes.js:**
   ```javascript
   router.get('/new-metric', (req, res) => controller.getNewMetric(req, res))
   ```

3. **Call from frontend:**
   ```javascript
   const data = await fetch('http://localhost:3001/api/dashboard/new-metric').then(r => r.json())
   ```

---

## Notes

- All routes are GET (read-only for dashboard)
- No POST/PUT/DELETE implemented yet (data modifications not required)
- Error handling returns 500 with error message
- CORS is enabled (frontend can access from different origin)
- JSON file paths are hardcoded in repositories (production should use env vars)
