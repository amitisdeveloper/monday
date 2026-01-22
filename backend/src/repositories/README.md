# HELA Repository Layer

Repository pattern implementation for HELA Complaint Management System. All repositories read from JSON files and provide database-like methods.

## Folder Structure

```
backend/src/repositories/
├── interfaces/          # Interface definitions
│   └── *.js
└── json/               # JSON file repositories
    ├── JsonProjectRepository.js
    ├── JsonLocationRepository.js
    ├── JsonSystemRepository.js (NEW)
    ├── JsonDGRunningRepository.js (NEW)
    ├── JsonShipmentRepository.js (NEW)
    ├── JsonActivityRepository.js
    ├── JsonComplaintRepository.js
    ├── JsonAssetRepository.js
    ├── JsonStaffRepository.js
    ├── JsonUserRepository.js
    ├── JsonTaskRepository.js
    └── JsonComplaintStatusHistoryRepository.js
```

## Repository Classes & Methods

### JsonProjectRepository
Manages HELA project/operation data.

**Methods:**
- `findAll()` - Get all projects
- `findById(id)` - Get project by ID
- `findByStatus(status)` - Filter by operational|partial|non_operational
- `findByRegion(region)` - Filter by region
- `findByManager(manager)` - Filter by manager name
- `findOperational()` - Get all operational projects
- `updateStatus(id, newStatus)` - Update project status
- `getCount()` - Total project count
- `getStatusSummary()` - Count by status

---

### JsonLocationRepository
Manages physical facility locations.

**Methods:**
- `findAll()` - Get all locations
- `findById(id)` - Get location by ID
- `findByProjectId(projectId)` - Get locations for a project
- `findByRegion(region)` - Filter by region
- `findByCity(city)` - Filter by city
- `findByState(state)` - Filter by state
- `getCount()` - Total location count
- `getRegionSummary()` - Count locations by region

---

### JsonSystemRepository ⭐ NEW
Manages infrastructure systems (Antenna, Power, HVAC, Water, etc.).

**Methods:**
- `findAll()` - Get all systems
- `findById(id)` - Get system by ID
- `findByLocationId(locationId)` - Get systems at a location
- `findByProjectId(projectId)` - Get systems for a project
- `findByStatus(status)` - Filter by operational|partial|maintenance
- `findByType(type)` - Filter by system type
- `findByUptimeRange(minUptime, maxUptime)` - Filter by uptime percentage
- `updateStatus(id, newStatus)` - Update system status
- `updateLastMaintenance(id, timestamp)` - Update maintenance timestamp

---

### JsonDGRunningRepository ⭐ NEW
Manages diesel generator sets and their real-time metrics.

**Methods:**
- `findAll()` - Get all DG sets
- `findById(id)` - Get DG set by ID
- `findByLocationId(locationId)` - Get DG sets at a location
- `findByProjectId(projectId)` - Get DG sets for a project
- `findByStatus(status)` - Filter by running|idle|maintenance
- `findRunning()` - Get currently running DG sets
- `findCriticalFuel(threshold=30)` - Get DG sets with low fuel
- `findHighLoad(threshold=80)` - Get DG sets with high load
- `updateStatus(id, newStatus)` - Update DG status
- `updateMetrics(id, metrics)` - Update multiple metrics (rpm, temperature, etc.)
- `updateFuelLevel(id, fuelLevel)` - Update fuel level
- `getTotalCapacity()` - Calculate total power capacity
- `getTotalCurrentOutput()` - Calculate current power output

---

### JsonShipmentRepository ⭐ NEW
Manages logistics and spare parts shipments.

**Methods:**
- `findAll()` - Get all shipments
- `findById(id)` - Get shipment by ID
- `findByProjectId(projectId)` - Get shipments for a project
- `findByStatus(status)` - Filter by pending|in_transit|delivered
- `findByDestination(destination)` - Filter by destination
- `findByAssignee(assignedTo)` - Get shipments assigned to person
- `findByPriority(priority)` - Filter by priority level
- `findPending()` - Get pending and in-transit shipments
- `findCritical()` - Get critical and high-priority shipments
- `findOverdue()` - Get overdue shipments
- `updateStatus(id, newStatus)` - Update shipment status
- `updateAssignee(id, assignedTo)` - Update assignment
- `countByStatus()` - Count shipments by status

---

### JsonActivityRepository (Enhanced)
Tracks all operational status changes and activities.

**Methods:**
- `findAll()` - Get all activities
- `findById(id)` - Get activity by ID
- `findByTaskId(taskId)` - Get activities for a task
- `findByPerformedBy(performedBy)` - Get activities by person
- `findByStatus(status)` - Filter by final status
- `findByStatusTransition(fromStatus, toStatus)` - Filter by transition type
- `findRecent(limit=10)` - Get recent activities
- `findBetweenDates(startDate, endDate)` - Filter by date range
- `findByDateRange(days=7)` - Get activities from last N days
- `addActivity(taskId, fromStatus, toStatus, taskTitle, performedBy)` - Log new activity
- `getActivityCount()` - Total activity count
- `getActivitySummaryByStatus()` - Count by status
- `getActivitySummaryByPerformer()` - Count by performer

---

### Other Repositories (Pre-existing)
- **JsonComplaintRepository** - Complaint/issue management
- **JsonAssetRepository** - Asset/equipment tracking
- **JsonStaffRepository** - Staff member information
- **JsonUserRepository** - User authentication & info
- **JsonTaskRepository** - Task/work order management
- **JsonComplaintStatusHistoryRepository** - Complaint status history

---

## Usage Pattern

```javascript
import { JsonProjectRepository } from './repositories/json/JsonProjectRepository.js'
import { JsonDGRunningRepository } from './repositories/json/JsonDGRunningRepository.js'

const projectRepo = new JsonProjectRepository()
const dgRepo = new JsonDGRunningRepository()

// Get all operational projects
const projects = await projectRepo.findOperational()

// Get running DG sets
const dgSets = await dgRepo.findRunning()

// Get DG sets with critical fuel
const critical = await dgRepo.findCriticalFuel(30)

// Update DG metrics
const updated = await dgRepo.updateMetrics('DG-001', {
  fuelLevel: 45,
  temperature: 50.2,
  loadPercentage: 75
})
```

## Key Features

✓ **No Express/API coupling** - Pure file I/O and data manipulation  
✓ **Async/await** - All methods are async for scalability  
✓ **Error handling** - Try-catch blocks with fallback values  
✓ **DB-ready methods** - Methods mirror standard database operations  
✓ **HELA terminology** - Uses domain-specific names and concepts  
✓ **Data linking** - Supports querying by foreign keys (projectId, locationId)  
✓ **Calculations** - Includes aggregation methods (counts, summaries, totals)  
✓ **Filtering** - Multiple filter methods for flexible queries  
✓ **Updates** - Status and metric update methods for write operations  

## Data Files

- `/backend/db/projects.json` - HELA operations (ANTENNA A, POWER SYSTEM, etc.)
- `/backend/db/locations.json` - Physical facility locations
- `/backend/db/systems.json` - Infrastructure systems
- `/backend/db/dg_running.json` - Diesel generator metrics
- `/backend/db/shipments.json` - Logistics tracking
- `/backend/db/activity.json` - Operation history and status changes
- `/backend/db/complaints.json` - Issues and complaints
- `/backend/db/users.json` - User data
- `/backend/db/staff.json` - Staff information
- `/backend/db/tasks.json` - Work orders and tasks
- `/backend/db/assets.json` - Asset inventory

---

**Ready for:** Express API controllers, service layer, business logic, aggregation queries
