from datetime import datetime
from typing import Optional
from pydantic import BaseModel

class TripBase(BaseModel):
    route_id: int
    vehicle_id: int
    driver_id: int
    shipment_id: Optional[int] = None
    status: Optional[str] = "Scheduled"
    actual_distance_km: Optional[float] = 0.0

class TripCreate(TripBase):
    pass

class TripUpdate(BaseModel):
    status: Optional[str] = None
    end_time: Optional[datetime] = None
    actual_distance_km: Optional[float] = None

class TripResponse(TripBase):
    id: int
    trip_code: str
    start_time: Optional[datetime] = None
    end_time: Optional[datetime] = None
    created_at: datetime

    class Config:
        from_attributes = True
