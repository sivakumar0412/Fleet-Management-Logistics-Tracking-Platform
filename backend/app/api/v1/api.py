from fastapi import APIRouter
from app.api.v1.endpoints import (
    auth, users, vehicles, drivers, shipments, routes,
    trips, maintenance, fuel, notifications, reports, dashboard
)

api_router = APIRouter()

api_router.include_router(auth.router, prefix="/auth", tags=["Authentication"])
api_router.include_router(users.router, prefix="/users", tags=["Users"])
api_router.include_router(vehicles.router, prefix="/vehicles", tags=["Fleet Vehicles"])
api_router.include_router(drivers.router, prefix="/drivers", tags=["Driver Management"])
api_router.include_router(shipments.router, prefix="/shipments", tags=["Shipments"])
api_router.include_router(routes.router, prefix="/routes", tags=["Route Optimization"])
api_router.include_router(trips.router, prefix="/trips", tags=["Trip Management"])
api_router.include_router(maintenance.router, prefix="/maintenance", tags=["Vehicle Maintenance"])
api_router.include_router(fuel.router, prefix="/fuel", tags=["Fuel Management"])
api_router.include_router(notifications.router, prefix="/notifications", tags=["Notifications"])
api_router.include_router(reports.router, prefix="/reports", tags=["Reports & Export"])
api_router.include_router(dashboard.router, prefix="/dashboard", tags=["Dashboards & Analytics"])
