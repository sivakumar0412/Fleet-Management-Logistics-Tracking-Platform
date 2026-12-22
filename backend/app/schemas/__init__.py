from app.schemas.user import UserCreate, UserResponse, UserUpdate, Token, LoginRequest, PasswordResetRequest, PasswordResetConfirm
from app.schemas.vehicle import VehicleCreate, VehicleResponse, VehicleUpdate
from app.schemas.driver import DriverCreate, DriverResponse, DriverUpdate, AttendanceCreate, AttendanceResponse
from app.schemas.shipment import ShipmentCreate, ShipmentResponse, ShipmentUpdate
from app.schemas.route import RouteCreate, RouteResponse, RouteOptimizeRequest
from app.schemas.trip import TripCreate, TripResponse, TripUpdate
from app.schemas.maintenance import MaintenanceCreate, MaintenanceResponse, MaintenanceUpdate
from app.schemas.fuel import FuelLogCreate, FuelLogResponse
from app.schemas.notification import NotificationCreate, NotificationResponse
from app.schemas.report import ReportCreate, ReportResponse
from app.schemas.dashboard import AdminDashboardMetrics, FleetDashboardMetrics, LogisticsDashboardMetrics

__all__ = [
    "UserCreate", "UserResponse", "UserUpdate", "Token", "LoginRequest", "PasswordResetRequest", "PasswordResetConfirm",
    "VehicleCreate", "VehicleResponse", "VehicleUpdate",
    "DriverCreate", "DriverResponse", "DriverUpdate", "AttendanceCreate", "AttendanceResponse",
    "ShipmentCreate", "ShipmentResponse", "ShipmentUpdate",
    "RouteCreate", "RouteResponse", "RouteOptimizeRequest",
    "TripCreate", "TripResponse", "TripUpdate",
    "MaintenanceCreate", "MaintenanceResponse", "MaintenanceUpdate",
    "FuelLogCreate", "FuelLogResponse",
    "NotificationCreate", "NotificationResponse",
    "ReportCreate", "ReportResponse",
    "AdminDashboardMetrics", "FleetDashboardMetrics", "LogisticsDashboardMetrics"
]
