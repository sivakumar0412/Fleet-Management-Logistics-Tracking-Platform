# FleetFlow Database & ER Diagram

FleetFlow uses PostgreSQL as its primary transactional relational database, managed via SQLAlchemy ORM and Alembic migrations.

## Entity Relationship Overview

```
+-----------+       +-----------+       +-------------+
|   Roles   | 1---N |   Users   | 1---1 |   Drivers   |
+-----------+       +-----------+       +-------------+
                          |                    |
                          | 1                  | 1
                          | N                  | N
                   +---------------+    +---------------+
                   | Notifications |    |   Vehicles    |
                   +---------------+    +---------------+
                                               |
                     +-------------------------+-------------------------+
                     | 1                       | 1                       | 1
                     | N                       | N                       | N
             +---------------+         +---------------+         +---------------+
             |  Maintenance  |         |   FuelLogs    |         | GPSLocations  |
             +---------------+         +---------------+         +---------------+
```

---

## Table Definitions

1. **`users`**: User login accounts, hashed passwords, roles (`Administrator`, `Fleet Manager`, `Dispatcher`, `Driver`).
2. **`roles`**: System permission roles.
3. **`vehicles`**: Fleet vehicles, registration numbers, types (Truck, Van, EV), capacity (KG), fuel types, and insurance details.
4. **`drivers`**: Driver license numbers, ratings, total trip counters, and current vehicle assignments.
5. **`shipments`**: Cargo tracking numbers, origin/destination addresses, weight, ETA, status timeline.
6. **`routes`**: Origin and destination coordinates, Haversine distance calculations, polyline geometries, optimization criteria (Fastest, Shortest, Fuel Efficient).
7. **`trips`**: Trip dispatch codes, assigned route, vehicle, driver, start and end timestamps.
8. **`maintenance`**: Vehicle service logs (Oil Change, Brake Service, Tyre Replacement, Engine Inspection), scheduled dates, and repair costs.
9. **`fuel_logs`**: Fuel refill records, fuel volume in liters, expense costs, odometer KM readings, and receipt references.
10. **`notifications`**: System notifications and alerts for users.
11. **`reports`**: History of compiled PDF/Excel/CSV exports.
12. **`attendance`**: Driver daily check-in and check-out attendance records.
13. **`gps_locations`**: GPS telemetry logs (latitude, longitude, speed, heading, timestamp).
14. **`activity_logs`**: System audit trail of operational user actions.
15. **`audit_logs`**: Table-level data change tracking logs.
