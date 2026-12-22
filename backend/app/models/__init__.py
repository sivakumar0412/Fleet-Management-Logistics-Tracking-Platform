from app.models.user import User, Role
from app.models.vehicle import Vehicle
from app.models.driver import Driver
from app.models.shipment import Shipment
from app.models.route import Route
from app.models.trip import Trip
from app.models.maintenance import Maintenance
from app.models.fuel import FuelLog
from app.models.notification import Notification
from app.models.report import Report
from app.models.attendance import Attendance
from app.models.gps import GPSLocation
from app.models.log import ActivityLog, AuditLog

__all__ = [
    "User", "Role", "Vehicle", "Driver", "Shipment", "Route", "Trip",
    "Maintenance", "FuelLog", "Notification", "Report", "Attendance",
    "GPSLocation", "ActivityLog", "AuditLog"
]
