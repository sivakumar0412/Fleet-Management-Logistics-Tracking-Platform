# FleetFlow System Architecture

FleetFlow utilizes a modular, decoupled micro-architecture designed for horizontal scalability, zero-downtime deployments, and real-time operational telemetry.

```
+-----------------------------------------------------------------------+
|                           REACT FRONTEND (Vite)                       |
|   +-------------------+ +--------------------+ +------------------+   |
|   | Executive Admin   | | Fleet Operations   | | Logistics Order  |   |
|   | Dashboard         | | Dashboard          | | Tracking         |   |
|   +-------------------+ +--------------------+ +------------------+   |
|   +-------------------+ +--------------------+ +------------------+   |
|   | Interactive Map   | | Recharts Analytics | | Report Exporter  |   |
|   | (Leaflet/OSM)     | | Visualizations    | | (PDF / CSV)      |   |
|   +-------------------+ +--------------------+ +------------------+   |
+-----------------------------------+-----------------------------------+
                                    |
                                HTTP / WS
                                    v
+-----------------------------------+-----------------------------------+
|                        FASTAPI BACKEND ENGINE                         |
|   +---------------------------------------------------------------+   |
|   |  CORS & Security Middleware (X-Frame, XSS, Nosniff Headers)   |   |
|   +---------------------------------------------------------------+   |
|   +-----------------+ +--------------------+ +--------------------+   |
|   | JWT / RBAC Auth | | REST API v1        | | WebSocket Manager|   |
|   | Security Guards | | Router Endpoints   | | (Live Telemetry) |   |
|   +-----------------+ +--------------------+ +--------------------+   |
|   +---------------------------------------------------------------+   |
|   | SQLAlchemy ORM Repository Layer                               |   |
|   +---------------------------------------------------------------+   |
+-------------------+-------------------------------+-------------------+
                    |                               |
                    v                               v
+-------------------+---------------+   +-----------+-------------------+
|     POSTGRESQL / SQLITE DATABASE   |   |   REDIS IN-MEMORY BROKER      |
|   - Users & Roles                 |   |   - Celery Task Queue         |
|   - Vehicles & Drivers            |   |   - Cache Store               |
|   - Shipments & Trips             |   +---------------+-------------------+
|   - Maintenance & Fuel Logs       |                   |
|   - Telemetry & Audit Logs        |                   v
+-----------------------------------+   +-------------------------------+
                                        |   CELERY BACKGROUND WORKER    |
                                        |   - Scheduled Reminders       |
                                        |   - Async Report Generator    |
                                        |   - Email & SMS Dispatcher    |
                                        +-------------------------------+
```

---

## Architectural Principles

1. **Separation of Concerns**: Controllers handles HTTP validation via Pydantic; Services encapsulate core business logic; Repositories handle database ORM operations.
2. **Real-time Telemetry Engine**: WebSockets broadcast live coordinate updates to all connected dashboard subscribers every 3 seconds.
3. **Role-Based Access Control (RBAC)**: Security guards check user permissions on every protected endpoint (`Administrator`, `Fleet Manager`, `Dispatcher`, `Driver`).
4. **Resilient Fallbacks**: Auto-switch to SQLite for instant local dev testing without external Postgres setup required.
