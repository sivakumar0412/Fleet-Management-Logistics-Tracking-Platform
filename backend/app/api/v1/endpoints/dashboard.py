from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.schemas.dashboard import AdminDashboardMetrics, FleetDashboardMetrics, LogisticsDashboardMetrics
from app.models.vehicle import Vehicle
from app.models.driver import Driver
from app.models.shipment import Shipment
from app.models.trip import Trip
from app.models.maintenance import Maintenance
from app.models.fuel import FuelLog
from app.models.log import ActivityLog
from app.api.deps import get_current_user
from app.models.user import User

router = APIRouter()

@router.get("/admin", response_model=AdminDashboardMetrics)
def get_admin_dashboard(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    total_vehicles = db.query(Vehicle).count()
    active_vehicles = db.query(Vehicle).filter(Vehicle.status.in_(["Available", "In Transit"])).count()
    inactive_vehicles = total_vehicles - active_vehicles
    
    total_drivers = db.query(Driver).count()
    total_trips = db.query(Trip).count()
    total_shipments = db.query(Shipment).count()
    maintenance_due = db.query(Maintenance).filter(Maintenance.status == "Pending").count()
    
    fuel_sum = sum(f.fuel_amount_liters for f in db.query(FuelLog).all())
    
    recent_logs = db.query(ActivityLog).order_by(ActivityLog.timestamp.desc()).limit(5).all()
    logs_data = [{"action": l.action, "details": l.details, "timestamp": str(l.timestamp)} for l in recent_logs]

    return {
        "total_vehicles": total_vehicles,
        "active_vehicles": active_vehicles,
        "inactive_vehicles": inactive_vehicles,
        "total_drivers": total_drivers,
        "total_trips": total_trips,
        "total_shipments": total_shipments,
        "maintenance_due": maintenance_due,
        "fuel_consumption_liters": round(fuel_sum, 2),
        "total_revenue": 148500.0,
        "recent_activities": logs_data
    }

@router.get("/fleet", response_model=FleetDashboardMetrics)
def get_fleet_dashboard(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    vehicles = db.query(Vehicle).all()
    status_summary = {
        "Available": sum(1 for v in vehicles if v.status == "Available"),
        "In Transit": sum(1 for v in vehicles if v.status == "In Transit"),
        "Maintenance": sum(1 for v in vehicles if v.status == "Maintenance"),
        "Out of Service": sum(1 for v in vehicles if v.status == "Out of Service")
    }
    
    utilization_rate = round((status_summary["In Transit"] / max(len(vehicles), 1)) * 100, 1)
    fuel_sum = sum(f.fuel_amount_liters for f in db.query(FuelLog).all())
    
    pending_maint = db.query(Maintenance).filter(Maintenance.status == "Pending").all()
    maint_alerts = [{"vehicle_id": m.vehicle_id, "type": m.service_type, "date": m.scheduled_date} for m in pending_maint]

    return {
        "vehicle_status_summary": status_summary,
        "fleet_utilization_rate": utilization_rate,
        "available_vehicles_count": status_summary["Available"],
        "fuel_usage_liters": round(fuel_sum, 2),
        "pending_maintenance_count": len(pending_maint),
        "recent_maintenance_alerts": maint_alerts
    }

@router.get("/logistics", response_model=LogisticsDashboardMetrics)
def get_logistics_dashboard(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    shipments = db.query(Shipment).all()
    counts = {
        "Created": sum(1 for s in shipments if s.status == "Created"),
        "Assigned": sum(1 for s in shipments if s.status == "Assigned"),
        "In Transit": sum(1 for s in shipments if s.status == "In Transit"),
        "Delayed": sum(1 for s in shipments if s.status == "Delayed"),
        "Delivered": sum(1 for s in shipments if s.status == "Delivered"),
        "Cancelled": sum(1 for s in shipments if s.status == "Cancelled")
    }

    delivered = counts["Delivered"]
    total = max(len(shipments), 1)
    progress_pct = round((delivered / total) * 100, 1)
    
    active_list = [
        {
            "tracking_number": s.tracking_number,
            "origin": s.origin,
            "destination": s.destination,
            "status": s.status,
            "eta": s.eta or "Pending"
        }
        for s in shipments if s.status in ["Assigned", "In Transit", "Delayed"]
    ]

    return {
        "shipment_status_counts": counts,
        "delivery_progress_percentage": progress_pct,
        "avg_eta_hours": 4.5,
        "completed_deliveries_count": delivered,
        "delayed_deliveries_count": counts["Delayed"],
        "active_shipments_list": active_list
    }
