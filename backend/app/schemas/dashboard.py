from typing import List, Dict, Any
from pydantic import BaseModel

class AdminDashboardMetrics(BaseModel):
    total_vehicles: int
    active_vehicles: int
    inactive_vehicles: int
    total_drivers: int
    total_trips: int
    total_shipments: int
    maintenance_due: int
    fuel_consumption_liters: float
    total_revenue: float
    recent_activities: List[Dict[str, Any]]

class FleetDashboardMetrics(BaseModel):
    vehicle_status_summary: Dict[str, int]
    fleet_utilization_rate: float
    available_vehicles_count: int
    fuel_usage_liters: float
    pending_maintenance_count: int
    recent_maintenance_alerts: List[Dict[str, Any]]

class LogisticsDashboardMetrics(BaseModel):
    shipment_status_counts: Dict[str, int]
    delivery_progress_percentage: float
    avg_eta_hours: float
    completed_deliveries_count: int
    delayed_deliveries_count: int
    active_shipments_list: List[Dict[str, Any]]
