from datetime import datetime
from typing import Optional
from pydantic import BaseModel

class RouteBase(BaseModel):
    name: str
    origin_name: str
    origin_lat: float
    origin_lng: float
    destination_name: str
    destination_lat: float
    destination_lng: float
    waypoints_json: Optional[str] = None
    distance_km: float
    estimated_time_mins: int
    route_type: Optional[str] = "Fastest"
    polyline: Optional[str] = None

class RouteCreate(RouteBase):
    pass

class RouteOptimizeRequest(BaseModel):
    origin: str
    destination: str
    optimization_criteria: Optional[str] = "Fastest"  # Shortest, Fastest, Fuel Efficient

class RouteResponse(RouteBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True
