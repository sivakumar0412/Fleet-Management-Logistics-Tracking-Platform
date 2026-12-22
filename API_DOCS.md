# FleetFlow API Documentation

The FleetFlow API follows RESTful architecture principles, returning JSON responses and using Standard HTTP Status Codes. OpenAPI / Swagger documentation is available interactively at `/docs`.

## Base Endpoint
`http://localhost:8000/api/v1`

---

## 1. Authentication Endpoints (`/auth`)

### `POST /auth/register`
Register a new user account.
- **Request Body**:
  ```json
  {
    "email": "operator@fleetflow.com",
    "password": "password123",
    "full_name": "Marcus Brody",
    "phone": "+1-800-555-0199",
    "role_name": "Dispatcher"
  }
  ```
- **Response** (201 Created): User object with ID and role.

### `POST /auth/login`
Authenticate user and obtain JWT access & refresh tokens (OAuth2 Form Data).
- **Form Parameters**: `username` (Email), `password`
- **Response** (200 OK):
  ```json
  {
    "access_token": "eyJhbGciOi...",
    "refresh_token": "eyJhbGciOi...",
    "token_type": "bearer",
    "user": { ... }
  }
  ```

### `GET /auth/me`
Retrieve currently logged-in user profile. Header: `Authorization: Bearer <token>`.

---

## 2. Fleet Vehicle Endpoints (`/vehicles`)

### `GET /vehicles/`
List all fleet vehicles with optional filtering.
- **Query Parameters**: `status`, `vehicle_type`, `search`
- **Response**: List of vehicle records.

### `POST /vehicles/`
Register a new fleet vehicle.
- **Request Body**:
  ```json
  {
    "registration_number": "VH-2001",
    "vehicle_type": "Freight Truck",
    "make": "Volvo",
    "model": "FH16",
    "capacity_kg": 28000,
    "fuel_type": "Diesel",
    "status": "Available"
  }
  ```

### `GET /vehicles/{id}`
Retrieve full details of a specific vehicle.

---

## 3. Shipment Endpoints (`/shipments`)

### `GET /shipments/`
Retrieve list of shipments with search & status filtering.

### `POST /shipments/`
Dispatch a new cargo shipment.
- **Request Body**:
  ```json
  {
    "sender_name": "Acme Electronics",
    "sender_address": "100 Tech Blvd, NY",
    "receiver_name": "Global Stores",
    "receiver_address": "500 Logistics Way, Chicago",
    "origin": "New York",
    "destination": "Chicago",
    "weight_kg": 3400.0,
    "status": "Created"
  }
  ```

### `GET /shipments/track/{tracking_number}`
Public shipment tracking endpoint by tracking number string (e.g., `TRK-98231`).

---

## 4. Route Optimization Endpoints (`/routes`)

### `POST /routes/optimize`
Calculate shortest, fastest, or fuel-efficient route between origin and destination hubs.
- **Request Body**:
  ```json
  {
    "origin": "New York",
    "destination": "Chicago",
    "optimization_criteria": "Fastest"
  }
  ```

---

## 5. Analytics & Dashboard Endpoints (`/dashboard`)

- `GET /dashboard/admin`: Executive KPIs, total revenue, fleet status counts, recent logs.
- `GET /dashboard/fleet`: Fleet utilization percentage, available count, fuel usage.
- `GET /dashboard/logistics`: Delivery fulfillment percentage, average ETA, active order list.

---

## 6. Reports & Export (`/reports`)

### `POST /reports/export?report_type=Fleet&file_format=CSV`
Generates downloadable binary or text report file in **CSV**, **Excel**, or **PDF** format.
