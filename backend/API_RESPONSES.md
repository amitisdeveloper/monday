# HELA Dashboard API Responses

## Base URL
```
http://localhost:3001/api
```

---

## 1. GET /api/dashboard/kpis

**Description:** Returns key performance indicators for HELA operations dashboard

**Response:**
```json
{
  "totalProjects": 5,
  "operationalProjects": 4,
  "partialProjects": 1,
  "nonOperationalProjects": 0,
  "totalLocations": 5,
  "totalSystems": 8,
  "operationalSystems": 7,
  "totalDGSets": 5,
  "runningDGSets": 3,
  "idleDGSets": 1,
  "maintenanceDGSets": 1,
  "totalShipments": 6,
  "pendingShipments": 3,
  "deliveredShipments": 2,
  "criticalShipments": 2,
  "totalActivities": 18
}
```

**Usage:**
```javascript
const kpis = await fetch('http://localhost:3001/api/dashboard/kpis').then(r => r.json())
```

---

## 2. GET /api/dashboard/cities

**Description:** Returns detailed information about all operational locations with system and DG metrics

**Response:**
```json
[
  {
    "id": "LOC-001",
    "name": "Delhi DC",
    "city": "New Delhi",
    "state": "Delhi",
    "region": "North",
    "latitude": 28.7041,
    "longitude": 77.1025,
    "projectId": "HELA-001",
    "systems": {
      "total": 2,
      "operational": 2,
      "avgUptime": 99.5
    },
    "dgSets": {
      "total": 1,
      "running": 1
    },
    "shipments": {
      "pending": 1,
      "inTransit": 0,
      "delivered": 0
    }
  },
  {
    "id": "LOC-002",
    "name": "Mumbai Hub",
    "city": "Mumbai",
    "state": "Maharashtra",
    "region": "West",
    "latitude": 19.0760,
    "longitude": 72.8777,
    "projectId": "HELA-002",
    "systems": {
      "total": 2,
      "operational": 2,
      "avgUptime": 99.7
    },
    "dgSets": {
      "total": 2,
      "running": 2
    },
    "shipments": {
      "pending": 0,
      "inTransit": 1,
      "delivered": 2
    }
  }
]
```

**Query Parameters:** None

**Usage:**
```javascript
const cities = await fetch('http://localhost:3001/api/dashboard/cities').then(r => r.json())

cities.forEach(city => {
  console.log(`${city.name}: ${city.systems.operational}/${city.systems.total} systems operational`)
})
```

---

## 3. GET /api/dashboard/recent-activity

**Description:** Returns recent operational activities and status changes

**Query Parameters:**
- `limit` (optional): Number of activities to return (default: 10)

**Response:**
```json
[
  {
    "id": "ACT-001",
    "taskId": "CMP-0001",
    "taskTitle": "DG SET A - Fuel level critical",
    "fromStatus": "todo",
    "toStatus": "in_progress",
    "timestamp": "2025-01-18T06:30:00Z",
    "performedBy": "Rajesh Kumar"
  },
  {
    "id": "ACT-002",
    "taskId": "CMP-0002",
    "taskTitle": "ANTENNA A - Signal strength degradation",
    "fromStatus": "todo",
    "toStatus": "in_progress",
    "timestamp": "2025-01-18T08:00:00Z",
    "performedBy": "Priya Sharma"
  },
  {
    "id": "ACT-003",
    "taskId": "CMP-0002",
    "taskTitle": "ANTENNA A - Signal strength degradation",
    "fromStatus": "in_progress",
    "toStatus": "review",
    "timestamp": "2025-01-18T09:15:00Z",
    "performedBy": "Priya Sharma"
  }
]
```

**Usage:**
```javascript
const recentActivities = await fetch('http://localhost:3001/api/dashboard/recent-activity?limit=5').then(r => r.json())

recentActivities.forEach(activity => {
  console.log(`${activity.performedBy}: ${activity.taskId} moved from ${activity.fromStatus} to ${activity.toStatus}`)
})
```

---

## 4. GET /api/projects

**Description:** Returns all HELA projects with detailed metadata about locations, systems, and DG sets

**Response:**
```json
[
  {
    "id": "HELA-001",
    "name": "ANTENNA A",
    "description": "Primary antenna transmission system",
    "status": "operational",
    "region": "North",
    "manager": "Rajesh Kumar",
    "locations": {
      "total": 1,
      "list": [
        {
          "id": "LOC-001",
          "name": "Delhi DC",
          "city": "New Delhi"
        }
      ]
    },
    "systems": {
      "total": 1,
      "operational": 1
    },
    "dgSets": {
      "total": 1,
      "running": 1
    }
  },
  {
    "id": "HELA-002",
    "name": "POWER SYSTEM",
    "description": "Main power distribution and management",
    "status": "operational",
    "region": "Central",
    "manager": "Priya Sharma",
    "locations": {
      "total": 2,
      "list": [
        {
          "id": "LOC-001",
          "name": "Delhi DC",
          "city": "New Delhi"
        },
        {
          "id": "LOC-002",
          "name": "Mumbai Hub",
          "city": "Mumbai"
        }
      ]
    },
    "systems": {
      "total": 2,
      "operational": 2
    },
    "dgSets": {
      "total": 2,
      "running": 1
    }
  },
  {
    "id": "HELA-003",
    "name": "HVAC CONTROL",
    "description": "Heating, ventilation, and air conditioning management",
    "status": "partial",
    "region": "South",
    "manager": "Arun Singh",
    "locations": {
      "total": 1,
      "list": [
        {
          "id": "LOC-003",
          "name": "Bangalore Center",
          "city": "Bangalore"
        }
      ]
    },
    "systems": {
      "total": 2,
      "operational": 1
    },
    "dgSets": {
      "total": 1,
      "running": 0
    }
  }
]
```

**Usage:**
```javascript
const projects = await fetch('http://localhost:3001/api/projects').then(r => r.json())

const operationalProjects = projects.filter(p => p.status === 'operational')
const partialProjects = projects.filter(p => p.status === 'partial')

console.log(`${operationalProjects.length} operational, ${partialProjects.length} partial`)
```

---

## Additional APIs (Supporting)

### GET /api/dashboard/systems

**Description:** Overview of all infrastructure systems

**Response:**
```json
{
  "total": 8,
  "byStatus": {
    "operational": 7,
    "partial": 0,
    "maintenance": 1
  },
  "byType": {
    "transmission": 2,
    "power": 2,
    "climate": 2,
    "water": 2
  },
  "avgUptime": 99.3,
  "systems": [
    {
      "id": "SYS-001",
      "name": "ANTENNA A",
      "type": "transmission",
      "status": "operational",
      "uptime": 99.8,
      "locationId": "LOC-001",
      "projectId": "HELA-001"
    }
  ]
}
```

---

### GET /api/dashboard/dg-status

**Description:** Comprehensive diesel generator status and power metrics

**Response:**
```json
{
  "total": 5,
  "byStatus": {
    "running": 3,
    "idle": 1,
    "maintenance": 1
  },
  "power": {
    "totalCapacity": "750kW",
    "currentOutput": "637.5kW",
    "utilizationPercent": "85.0"
  },
  "alerts": {
    "criticalFuel": 1,
    "highLoad": 2
  },
  "dgSets": [
    {
      "id": "DG-001",
      "name": "DG SET A",
      "model": "Cummins 250kVA",
      "status": "running",
      "fuelLevel": 75,
      "rpm": 1500,
      "powerOutput": "220kW",
      "temperature": 45.5,
      "loadPercentage": 85,
      "hoursRun": 2450,
      "locationId": "LOC-001"
    }
  ]
}
```

---

### GET /api/dashboard/shipments

**Description:** Logistics and spare parts shipment tracking

**Response:**
```json
{
  "total": 6,
  "byStatus": {
    "pending": 2,
    "in_transit": 2,
    "delivered": 2
  },
  "byPriority": {
    "critical": 1,
    "high": 2,
    "medium": 2,
    "low": 1
  },
  "alerts": {
    "pendingShipments": 4,
    "criticalShipments": 1,
    "overdueShipments": 0
  },
  "shipments": [
    {
      "id": "SHP-001",
      "description": "Spare parts for DG SET A - alternator",
      "status": "in_transit",
      "priority": "high",
      "destination": "LOC-001",
      "expectedDelivery": "2025-01-20T14:00:00Z",
      "assignedTo": "Rajesh Kumar",
      "itemCount": 5,
      "projectId": "HELA-002"
    }
  ]
}
```

---

## Frontend Integration Examples

### Dashboard KPIs Strip
```typescript
async function loadDashboard() {
  const kpis = await fetch('http://localhost:3001/api/dashboard/kpis').then(r => r.json())
  
  return [
    { label: 'Total Projects', value: kpis.totalProjects },
    { label: 'Operational', value: kpis.operationalProjects },
    { label: 'Running DGs', value: kpis.runningDGSets },
    { label: 'Pending Shipments', value: kpis.pendingShipments },
    { label: 'Critical Alerts', value: kpis.criticalShipments }
  ]
}
```

### Cities/Locations Map
```typescript
async function loadCitiesForMap() {
  const cities = await fetch('http://localhost:3001/api/dashboard/cities').then(r => r.json())
  
  return cities.map(city => ({
    lat: city.latitude,
    lng: city.longitude,
    name: city.name,
    systems: city.systems.operational,
    dgs: city.dgSets.running
  }))
}
```

### Recent Activity Timeline
```typescript
async function loadActivityLog() {
  const activities = await fetch('http://localhost:3001/api/dashboard/recent-activity?limit=10').then(r => r.json())
  
  return activities.map(a => ({
    id: a.id,
    message: `${a.performedBy}: ${a.taskTitle}`,
    status: a.toStatus,
    time: new Date(a.timestamp)
  }))
}
```

### Projects Overview
```typescript
async function loadProjectsOverview() {
  const projects = await fetch('http://localhost:3001/api/projects').then(r => r.json())
  
  return {
    total: projects.length,
    operational: projects.filter(p => p.status === 'operational').length,
    partial: projects.filter(p => p.status === 'partial').length,
    projects: projects.map(p => ({
      id: p.id,
      name: p.name,
      status: p.status,
      manager: p.manager,
      locations: p.locations.total,
      systems: p.systems.operational
    }))
  }
}
```

---

## Response Characteristics

### Data Aggregation
- **Frontend-friendly shapes**: Data is transformed from raw JSON to usable structures
- **Pre-calculated metrics**: Counts, totals, and summaries are computed server-side
- **Nested relationships**: Related entities are included (not just IDs)

### No Raw Exposure
- ❌ Raw JSON files NOT sent to frontend
- ✅ Structured, aggregated responses only
- ✅ Computed metrics (averages, percentages, totals)
- ✅ Human-readable formats

### Performance Considerations
- All data aggregation happens in controllers
- No pagination (small dataset, all returned)
- No filtering at API level (do filtering frontend-side or extend query params)
- Queries are optimized via repository pattern

---

## Error Handling

All endpoints return standardized error responses:

```json
{
  "error": "Failed to fetch [resource]"
}
```

Status Code: **500**

---

## Route Summary

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/dashboard/kpis` | Key performance indicators |
| GET | `/api/dashboard/cities` | Locations with system metrics |
| GET | `/api/dashboard/recent-activity` | Activity log |
| GET | `/api/dashboard/systems` | Infrastructure systems overview |
| GET | `/api/dashboard/dg-status` | Diesel generator status |
| GET | `/api/dashboard/shipments` | Logistics tracking |
| GET | `/api/projects` | All HELA projects |
