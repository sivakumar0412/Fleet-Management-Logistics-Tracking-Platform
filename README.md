# FleetFlow – Fleet Management & Logistics Tracking Platform

> **A Comprehensive, Production-Ready, Full-Stack Fleet Management and Logistics Telemetry Platform**

---

## Table of Contents
1. [Project Introduction](#1-project-introduction)
2. [System Architecture](#2-system-architecture)
3. [Complete Project Workflow](#3-complete-project-workflow)
4. [Module Explanation](#4-module-explanation)
5. [Database Design](#5-database-design)
6. [API Flow](#6-api-flow)
7. [Folder Structure](#7-folder-structure)
8. [Project Execution Flow](#8-project-execution-flow)
9. [Sequence Diagrams](#9-sequence-diagrams)
10. [Installation and Setup](#10-installation-and-setup)
11. [Testing](#11-testing)
12. [Future Enhancements](#12-future-enhancements)

---

## 1. Project Introduction

### Purpose of the Project
**FleetFlow** is an enterprise-grade, centralized Fleet Management and Logistics Tracking Platform designed to manage commercial vehicle fleets, driver operations, cargo shipments, route optimization, vehicle health maintenance, fuel consumption, and real-time GPS telemetry from one unified control dashboard.

### Problems It Solves
1. **Lack of Real-Time Visibility**: Eliminates blind spots by streaming live vehicle coordinates, speed, and heading over WebSockets directly to an interactive dashboard map.
2. **Inefficient Route Planning**: Avoids wasted fuel and delayed deliveries by utilizing Haversine distance calculations and route optimization algorithms (Shortest, Fastest, Fuel-Efficient).
3. **Unscheduled Breakdowns & High Maintenance Costs**: Replaces reactive repair with proactive maintenance scheduling (oil changes, brake renewals, engine inspections).
4. **Fuel Fraud & Expense Leakage**: Tracks odometer readings against fuel volume purchased, identifying abnormal fuel consumption patterns.
5. **Fragmented Communication**: Replaces manual spreadsheets with Role-Based Access Control (RBAC) linking Admins, Fleet Managers, Dispatchers, and Drivers seamlessly.

### Target User Roles

```mermaid
graph TD
    User([Platform User]) --> Admin[1. Administrator]
    User --> Manager[2. Fleet Manager]
    User --> Dispatcher[3. Dispatcher]
    User --> Driver[4. Driver]

    Admin -->|Full Access| Security[Users, System Settings, Audit Logs]
    Manager -->|Fleet Control| Fleet[Vehicles, Maintenance, Fuel Logs, Drivers]
    Dispatcher -->|Logistics Control| Logistics[Shipments, Route Optimizer, Trips]
    Driver -->|Field Mobile Access| Task[View Assigned Trips, Refill Entry, Attendance]
```

- **Administrator**: Complete system control over users, roles, security settings, audit logs, and global operational metrics.
- **Fleet Manager**: Manages vehicle registrations, driver profiles, maintenance schedules, fuel tracking, and fleet utilization.
- **Dispatcher**: Handles shipment order creation, driver & vehicle trip assignments, route optimization, and delivery progress tracking.
- **Driver**: Accesses field dashboard to view assigned trips, update duty status, record fuel refills, and log attendance.

---

## 2. System Architecture

### Overall Architecture
FleetFlow uses a decoupled micro-architecture combining a high-performance **FastAPI** backend with a modern **React SPA** frontend, powered by **PostgreSQL** for relational data, **MongoDB** for audit logs and raw telemetry history, **Redis** for in-memory caching & WebSockets pub/sub, and **Celery** for background task execution.

```mermaid
graph TB
    subgraph Client Tier
        UI[React 18 SPA + Vite + Tailwind CSS]
        Map[Leaflet / OpenStreetMap Telemetry UI]
    end

    subgraph API & Realtime Tier
        FastAPI[FastAPI Backend Framework]
        WS[WebSocket Manager Server]
        Middleware[Security & Request Middleware]
    end

    subgraph Data & Persistence Tier
        PG[(PostgreSQL Database)]
        Mongo[(MongoDB Log Store)]
    end

    subgraph Asynchronous Task Tier
        Redis[(Redis Message Broker & Cache)]
        CeleryWorker[Celery Background Task Worker]
        SMTP[Email & SMS Dispatcher]
    end

    UI -->|REST HTTP Requests| FastAPI
    UI <-->|Bidirectional WebSockets| WS
    FastAPI --> Middleware
    Middleware --> Services[Business Services Layer]
    Services -->|ORM Queries| PG
    Services -->|Raw Logs / Telemetry| Mongo
    Services -->|Enqueue Tasks| Redis
    Redis --> CeleryWorker
    CeleryWorker --> SMTP
    WS <-->|Publish / Subscribe| Redis
```

---

## 3. Complete Project Workflow

### Step 1: User Opens the Application
- **User Action**: Navigates to `http://localhost:5173`.
- **Frontend Page**: `LoginPage.jsx` rendered inside `AuthLayout.jsx`.
- **Backend API**: None (Static SPA bundle loaded).
- **Service**: N/A.
- **Database Tables**: N/A.
- **Response**: HTML / CSS / JS SPA assets.
- **User Interface**: Displays branded login portal with email and password fields.

---

### Step 2: User Login and JWT Authentication
- **User Action**: Inputs credentials (`admin@fleetflow.com` / `password123`) and clicks **Sign In**.
- **Frontend Page**: `LoginPage.jsx`.
- **Backend API**: `POST /api/v1/auth/login` (Form-data: `username`, `password`).
- **Service**: `auth_service.authenticate_user(db, email, password)`.
- **Database Tables**: Reads `users` table joined with `roles`.
- **Response**:
  ```json
  {
    "access_token": "eyJhbGciOi...",
    "refresh_token": "eyJhbGciOi...",
    "token_type": "bearer",
    "user": { "id": 1, "email": "admin@fleetflow.com", "role": { "name": "Administrator" } }
  }
  ```
- **User Interface**: User is authenticated, token saved in `localStorage`, and redirected to `/admin-dashboard`.

---

### Step 3: Dashboard Loading
- **User Action**: Lands on `/admin-dashboard`.
- **Frontend Page**: `AdminDashboard.jsx`.
- **Backend API**: `GET /api/v1/dashboard/admin`.
- **Service**: `dashboard.get_admin_dashboard(db)`.
- **Database Tables**: Queries `vehicles`, `drivers`, `trips`, `shipments`, `maintenance`, `fuel_logs`, `activity_logs`.
- **Response**:
  ```json
  {
    "total_vehicles": 5, "active_vehicles": 4, "total_drivers": 3,
    "total_shipments": 4, "total_revenue": 148500.0, "recent_activities": [...]
  }
  ```
- **User Interface**: Displays 4 metric KPI cards, live fleet status bar chart, fuel consumption line chart, and activity feed.

---

### Step 4: Vehicle Management
- **User Action**: Clicks **Vehicles** in sidebar and submits **Register New Vehicle** modal form.
- **Frontend Page**: `VehiclesPage.jsx` & `Modal.jsx`.
- **Backend API**: `POST /api/v1/vehicles/`.
- **Service**: `fleet_repo.vehicle_repo.create(db, vehicle_in)`.
- **Database Tables**: Inserts new record into `vehicles` table; creates log in `audit_logs`.
- **Response**: `201 Created` with new vehicle object containing ID and timestamp.
- **User Interface**: Modal closes, data table updates automatically showing the new vehicle in `Available` status.

---

### Step 5: Driver Management
- **User Action**: Navigates to `/drivers` to inspect personnel ratings and trip history.
- **Frontend Page**: `DriversPage.jsx`.
- **Backend API**: `GET /api/v1/drivers/`.
- **Service**: `driver_repo.get_multi(db)`.
- **Database Tables**: Joins `drivers` and `users`.
- **Response**: List of drivers with license numbers, expiry dates, rating (e.g., 4.9), and total trips completed.
- **User Interface**: Interactive data table displaying driver cards with star ratings and duty badges.

---

### Step 6: Shipment Creation
- **User Action**: Navigates to `/shipments` and clicks **Create New Shipment**.
- **Frontend Page**: `ShipmentsPage.jsx`.
- **Backend API**: `POST /api/v1/shipments/`.
- **Service**: Generates tracking number `TRK-XXXXX`, initializes timeline JSON array.
- **Database Tables**: Inserts record into `shipments`.
- **Response**: `201 Created` with generated tracking code (e.g., `TRK-98231`).
- **User Interface**: New shipment card appears with `Created` status badge.

---

### Step 7: Driver and Vehicle Assignment
- **User Action**: Updates shipment record to assign Vehicle `#1` and Driver `#1`.
- **Frontend Page**: `ShipmentsPage.jsx` / `ShipmentDetailPage.jsx`.
- **Backend API**: `PUT /api/v1/shipments/{id}` and `POST /api/v1/trips/`.
- **Service**: Updates `shipments.assigned_vehicle_id`, updates `vehicles.status` to `In Transit`, creates new `Trip` record.
- **Database Tables**: Updates `shipments`, `vehicles`, `trips`.
- **Response**: Updated shipment object.
- **User Interface**: Shipment status badge changes to `Assigned` / `In Transit`.

---

### Step 8: Route Optimization
- **User Action**: Navigates to `/route-optimizer`, selects Origin `New York`, Destination `Chicago`, and selects `Fastest`.
- **Frontend Page**: `RouteOptimizerPage.jsx`.
- **Backend API**: `POST /api/v1/routes/optimize`.
- **Service**: `RouteOptimizationService.optimize_route()`. Calculates distance using Haversine formula, estimates duration, and generates polyline waypoints.
- **Database Tables**: Inserts calculated path into `routes` table.
- **Response**:
  ```json
  {
    "name": "Route New York to Chicago (Fastest)",
    "distance_km": 1280.5, "estimated_time_mins": 720, "waypoints": [...]
  }
  ```
- **User Interface**: Renders route distance metrics and displays interactive polyline map.

---

### Step 9: Live GPS Tracking
- **User Action**: Views live map on Admin Dashboard or Route Optimizer.
- **Frontend Page**: `LiveMap.jsx` with `useWebSocket()` hook.
- **Backend API**: WebSocket Connection `ws://localhost:8000/ws/telemetry`.
- **Service**: `telemetry_simulator.py` broadcasts updated coordinates every 3 seconds.
- **Database Tables**: Appends telemetry ping to `gps_locations` & MongoDB `telemetry_logs`.
- **Response**:
  ```json
  {
    "type": "TELEMETRY_UPDATE",
    "vehicles": [{ "vehicle_id": 1, "reg": "VH-1001", "lat": 40.715, "lng": -74.010, "speed": 68.5 }]
  }
  ```
- **User Interface**: Vehicle markers on the Leaflet map smoothly glide to new GPS coordinates.

---

### Step 10: Shipment Status Updates
- **User Action**: Driver or Dispatcher marks shipment as `Delivered`.
- **Frontend Page**: `ShipmentDetailPage.jsx`.
- **Backend API**: `PUT /api/v1/shipments/{id}`.
- **Service**: Updates shipment status, appends timeline milestone, frees assigned vehicle (`status = Available`).
- **Database Tables**: Updates `shipments` and `vehicles`.
- **Response**: Updated shipment object.
- **User Interface**: Shipment badge updates to green `Delivered` badge.

---

### Step 11: Fuel Management
- **User Action**: Driver logs fuel refill at `/fuel-tracker`.
- **Frontend Page**: `FuelTrackerPage.jsx`.
- **Backend API**: `POST /api/v1/fuel/`.
- **Service**: Validates odometer reading and saves cost record.
- **Database Tables**: Inserts record into `fuel_logs`.
- **Response**: `201 Created` with saved fuel log entry.
- **User Interface**: Fuel log appears in data table, updating weekly fuel consumption chart.

---

### Step 12: Vehicle Maintenance Scheduling
- **User Action**: Fleet Manager schedules service at `/maintenance`.
- **Frontend Page**: `MaintenancePage.jsx`.
- **Backend API**: `POST /api/v1/maintenance/`.
- **Service**: Schedules service inspect date (e.g., `Brake Replacement`).
- **Database Tables**: Inserts into `maintenance`; sets vehicle status to `Maintenance` if inspection is immediate.
- **Response**: `201 Created` maintenance record.
- **User Interface**: Record appears in maintenance table with `Pending` / `In Progress` status badge.

---

### Step 13: Notifications using Redis and Celery
- **User Action**: Maintenance task trigger or delayed shipment alert occurs.
- **Frontend Page**: `Navbar.jsx` notification bell.
- **Backend API**: Celery Task `tasks.send_notification_email` dispatched via Redis queue.
- **Service**: Celery worker processes task in background, inserting notification into DB.
- **Database Tables**: Inserts into `notifications`.
- **Response**: Background task result `{"status": "sent"}`.
- **User Interface**: Red notification indicator badge lights up in Navbar.

---

### Step 14: Reports Generation (PDF, Excel, CSV)
- **User Action**: Navigates to `/reports`, selects `Fleet Inventory` and format `CSV`, clicks **Export**.
- **Frontend Page**: `ReportsPage.jsx`.
- **Backend API**: `POST /api/v1/reports/export?report_type=Fleet&file_format=CSV`.
- **Service**: `exporters.export_to_csv()`.
- **Database Tables**: Queries `vehicles`, inserts record into `reports`.
- **Response**: File download stream (`text/csv` attachment).
- **User Interface**: Browser triggers automatic file download (`Fleet_Report.csv`).

---

### Step 15: Analytics Dashboard
- **User Action**: Manager reviews high-level performance metrics.
- **Frontend Page**: `FleetDashboard.jsx` / `LogisticsDashboard.jsx`.
- **Backend API**: `GET /api/v1/dashboard/fleet` & `GET /api/v1/dashboard/logistics`.
- **Service**: Calculates fleet utilization percentage and delivery completion rates.
- **Database Tables**: Reads `vehicles`, `shipments`, `fuel_logs`.
- **Response**: Aggregated JSON analytics.
- **User Interface**: Displays pie charts, bar charts, and utilization gauges.

---

### Step 16: Logout
- **User Action**: Clicks **Logout** icon in Navbar.
- **Frontend Page**: `Navbar.jsx`.
- **Backend API**: N/A (Client-side token invalidation).
- **Service**: `AuthContext.logout()`.
- **Database Tables**: N/A.
- **Response**: Clears `localStorage`.
- **User Interface**: Redirects instantly to `/login`.

---

## 4. Module Explanation

```mermaid
graph LR
    Auth[1. Authentication] --> Fleet[2. Fleet Management]
    Auth --> Logistics[3. Shipment Tracking]
    Fleet --> Driver[4. Driver Management]
    Fleet --> Maint[5. Vehicle Maintenance]
    Fleet --> Fuel[6. Fuel Tracker]
    Logistics --> Route[7. Route Optimizer]
    Logistics --> GPS[8. Live GPS Tracking]
    Maint --> Notif[9. Celery Notifications]
    Fuel --> Reports[10. PDF/Excel Exporter]
    Reports --> Analytics[11. Dashboard Analytics]
```

- **Authentication Module**: Standard OAuth2 Password flow using JWT tokens with 7-day expiration and role guards (`Administrator`, `Fleet Manager`, `Dispatcher`, `Driver`).
- **Fleet Management Module**: Full CRUD for vehicles including make, model, registration numbers, payload capacity (KG), fuel types, and insurance policies.
- **Driver Management Module**: Tracks driver profiles, commercial license expiration dates, safety ratings, attendance logs, and trip history.
- **Shipment Management Module**: Dispatches cargo orders, assigns vehicles/drivers, calculates ETAs, and maintains audit timelines.
- **Route Optimization Module**: Computes Shortest, Fastest, and Fuel-Efficient routes using Haversine distance formulas and GPS waypoints.
- **GPS Tracking Module**: Real-time WebSockets streaming vehicle locations to Leaflet maps with zero page refreshes.
- **Fuel Management Module**: Logs fuel refill expenses, tracks odometer readings, and calculates mileage efficiency.
- **Vehicle Maintenance Module**: Schedules routine servicing (Oil Change, Brake Service, Tyre Replacement) with cost tracking.
- **Notification Module**: Asynchronous email and SMS alert queue backed by Redis and Celery workers.
- **Reports Module**: Export tools generating downloadable **PDF**, **Excel** (.xlsx), and **CSV** files.
- **Dashboard & Analytics Module**: Provides three specialized views for Executive Admins, Fleet Managers, and Logistics Dispatchers.

---

## 5. Database Design

### PostgreSQL Relational Tables
1. `users`: User credentials, full name, phone, role reference, active flag.
2. `roles`: Role definitions (`Administrator`, `Fleet Manager`, `Dispatcher`, `Driver`).
3. `vehicles`: Registration numbers, type, capacity, fuel type, status.
4. `drivers`: License numbers, rating, total trips, user reference.
5. `shipments`: Tracking codes, origin, destination, weight, status, ETA.
6. `routes`: Origin/destination coordinates, distance (KM), polyline string.
7. `trips`: Trip codes, assigned route, vehicle, driver, shipment.
8. `maintenance`: Vehicle service type, scheduled date, repair cost, status.
9. `fuel_logs`: Fuel liters, expense cost, odometer reading, receipt ref.
10. `notifications`: Notification title, message, type, read status.
11. `reports`: File format, title, download URL.
12. `attendance`: Driver check-in/out timestamps and date.
13. `gps_locations`: Telemetry pings (lat, lng, speed, heading).
14. `activity_logs`: User audit logs.
15. `audit_logs`: Data mutation logs.

### MongoDB Collections (Telemetry & System Logs)
- `raw_telemetry_pings`: High-frequency unstructured GPS coordinates from vehicle IoT hardware.
- `system_event_logs`: Debug logs and background job traces.

### Redis Usage
- **Celery Broker & Result Backend**: Manages task queues (`redis://localhost:6379/0`).
- **WebSocket Pub/Sub Channel**: Broadcasts live vehicle telemetry updates across multiple worker instances.

---

## 6. API Flow

```mermaid
sequenceDiagram
    autonumber
    actor User as User Browser
    participant React as React SPA (Vite)
    participant Axios as Axios API Client
    participant FastAPI as FastAPI Router
    participant Service as Business Service / Repo
    participant DB as PostgreSQL Database

    User->>React: Interacts with UI (e.g. Clicks Create Vehicle)
    React->>Axios: Sends API Request API.post('/vehicles', data)
    Axios->>FastAPI: HTTP POST /api/v1/vehicles (Bearer Token Header)
    FastAPI->>FastAPI: Security Middleware & Role Authorization Check
    FastAPI->>Service: vehicle_repo.create(db, vehicle_in)
    Service->>DB: INSERT INTO vehicles (...)
    DB-->>Service: Return DB Row Object
    Service-->>FastAPI: Return Pydantic VehicleResponse Model
    FastAPI-->>Axios: HTTP 201 Created (JSON Payload)
    Axios-->>React: Update Component State
    React-->>User: Re-render UI with New Vehicle Record
```

---

## 7. Folder Structure

```
FleetFlow1/
├── backend/
│   ├── app/
│   │   ├── api/                  # API Layer
│   │   │   ├── deps.py           # Dependency Injection & Role Guards
│   │   │   └── v1/
│   │   │       ├── api.py        # Central Router
│   │   │       └── endpoints/    # REST API Endpoint Handlers
│   │   ├── core/                 # App Settings, Security & Middleware
│   │   │   ├── config.py
│   │   │   ├── security.py
│   │   │   └── middleware.py
│   │   ├── database/             # Database Connection & Base
│   │   │   ├── session.py
│   │   │   └── base.py
│   │   ├── models/               # SQLAlchemy Models (15 Tables)
│   │   ├── schemas/              # Pydantic Schemas & Validation
│   │   ├── repositories/         # Database Access Object Layer
│   │   ├── services/             # Core Business Logic Services
│   │   ├── websocket/            # WebSockets Manager & Telemetry Simulator
│   │   ├── tasks/                # Celery Background Tasks (Email, Maintenance)
│   │   ├── utils/                # Report Exporters (PDF, Excel, CSV) & Haversine
│   │   └── main.py               # FastAPI Main Entrypoint
│   ├── alembic/                  # Alembic Database Migrations
│   ├── tests/                    # Pytest Integration Suite
│   ├── seed_data.py              # Backend Database Seeder
│   ├── requirements.txt          # Python Dependencies
│   └── Dockerfile                # Backend Docker Container
├── frontend/
│   ├── src/
│   │   ├── components/           # UI Components (Navbar, Sidebar, Map, Table, Modal)
│   │   ├── pages/                # Dashboards & Module Pages
│   │   ├── layouts/              # MainLayout & AuthLayout
│   │   ├── context/              # AuthContext & State Management
│   │   ├── hooks/                # useAuth & useWebSocket Hooks
│   │   ├── services/             # Axios API Client Services
│   │   ├── routes/               # AppRoutes & ProtectedRoute Guard
│   │   ├── styles/               # Tailwind CSS & Glassmorphism Theme
│   │   ├── App.jsx               # Main React Component
│   │   └── main.jsx              # React Entrypoint
│   ├── package.json              # Node.js Dependencies
│   ├── vite.config.js            # Vite Server Configuration
│   ├── tailwind.config.js        # Tailwind Config
│   └── Dockerfile                # Frontend Docker Container
├── docker-compose.yml            # Multi-Container Deployment Specification
├── seed_data.py                  # Root CLI Seeder Wrapper
├── README.md                     # Documentation
├── API_DOCS.md                   # REST Endpoint Specs
├── ARCHITECTURE.md               # System Architecture Specs
├── DATABASE.md                   # Database Entity Specs
└── DEPLOYMENT.md                 # Production Cloud Deployment Guide
```

---

## 8. Project Execution Flow

1. **Backend Initialization**: `uvicorn app.main:app` starts.
2. **Configuration Loading**: `config.py` loads environment variables and sets database URIs.
3. **Database Table Creation**: `Base.metadata.create_all(bind=engine)` creates relational tables automatically.
4. **Middleware Registration**: CORS and custom security headers middleware registered.
5. **Route Registration**: Router mounted at `/api/v1`.
6. **Telemetry Simulation Task**: Async task `start_telemetry_simulation()` initializes broadcast loops over WebSockets.
7. **Celery Worker Startup**: Celery worker connects to Redis broker listening for background jobs.
8. **Frontend Build & Mount**: Vite dev server compiles React app and mounts root element at `http://localhost:5173`.

---

## 9. Sequence Diagrams

### Login Sequence Diagram
```mermaid
sequenceDiagram
    actor Driver
    participant UI as React Login Page
    participant API as FastAPI /auth/login
    participant Sec as Security Module
    participant DB as PostgreSQL

    Driver->>UI: Input email & password
    UI->>API: POST /api/v1/auth/login
    API->>DB: Query User by Email
    DB-->>API: Return User & Hashed Password
    API->>Sec: verify_password(plain, hashed)
    Sec-->>API: Password Match True
    API->>Sec: create_access_token(user.id, role)
    Sec-->>API: Return JWT Token String
    API-->>UI: 200 OK + JWT Access Token
    UI-->>Driver: Save token & Navigate to Dashboard
```

### Shipment Creation Sequence Diagram
```mermaid
sequenceDiagram
    actor Dispatcher
    participant UI as React Shipments Page
    participant API as FastAPI /shipments
    participant Repo as Shipment Repository
    participant DB as PostgreSQL

    Dispatcher->>UI: Submit Shipment Modal Form
    UI->>API: POST /api/v1/shipments/
    API->>Repo: Generate Tracking Code TRK-XXXXX
    Repo->>DB: INSERT INTO shipments (...)
    DB-->>Repo: Return Row
    Repo-->>API: Return Shipment Response Model
    API-->>UI: 201 Created (JSON)
    UI-->>Dispatcher: Display New Shipment Record
```

### GPS Tracking Sequence Diagram
```mermaid
sequenceDiagram
    participant Simulator as Telemetry Simulator
    participant WS as WebSocket Manager
    participant UI as React Live Map UI

    Loop Every 3 Seconds
        Simulator->>Simulator: Update Vehicle Lat/Lng Coordinates
        Simulator->>WS: manager.broadcast(telemetry_payload)
        WS->>UI: Send JSON Payload over WebSocket Connection
        UI->>UI: Update Marker Positions on Leaflet Map
    end
```

### Report Generation Sequence Diagram
```mermaid
sequenceDiagram
    actor Manager
    participant UI as React Reports Page
    participant API as FastAPI /reports/export
    participant Util as Exporter Utility
    participant DB as PostgreSQL

    Manager->>UI: Select Fleet Report (CSV Format)
    UI->>API: POST /api/v1/reports/export?report_type=Fleet&file_format=CSV
    API->>DB: Query All Vehicle Records
    DB-->>API: Return Vehicle Objects List
    API->>Util: export_to_csv(data)
    Util-->>API: Formatted CSV String
    API-->>UI: HTTP Response (Content-Disposition: attachment)
    UI-->>Manager: Trigger Browser File Download
```

---

## 10. Installation and Setup

### Prerequisites
- Python 3.11+
- Node.js 18+ & npm
- Docker Desktop (Optional for container deployment)

### 1. Backend Setup
```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate
# Linux/macOS
source venv/bin/activate

pip install -r requirements.txt
python seed_data.py
uvicorn app.main:app --reload --port 8000
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### 3. Docker Compose Setup
```bash
docker-compose up --build -d
```

---

## 11. Testing

Run the backend Pytest test suite:
```bash
cd backend
python -m pytest tests
```

Expected Output:
```text
tests\test_auth.py ..                                                    [ 50%]
tests\test_shipments.py .                                                [ 75%]
tests\test_vehicles.py .                                                 [100%]
======================= 4 passed in 0.91s =======================
```

---

## 12. Future Enhancements

1. **AI Route Traffic Prediction**: Integration with machine learning models for real-time congestion forecasting.
2. **Cold-Chain Temperature Telemetry**: IoT temperature sensor integrations for refrigerated cargo containers.
3. **Automated Toll & Expense Capture**: Automatic toll road expense logging using ANPR camera feeds.
4. **Native Mobile Application**: React Native cross-platform application for drivers with offline GPS logging.
