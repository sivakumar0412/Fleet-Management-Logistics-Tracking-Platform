from datetime import datetime
from typing import Optional
from pydantic import BaseModel

class MaintenanceBase(BaseModel):
    vehicle_id: int
    service_type: str
    scheduled_date: str
    completed_date: Optional[str] = None
    cost: Optional[float] = 0.0
    status: Optional[str] = "Pending"
    notes: Optional[str] = None

class MaintenanceCreate(MaintenanceBase):
    pass

class MaintenanceUpdate(BaseModel):
    service_type: Optional[str] = None
    scheduled_date: Optional[str] = None
    completed_date: Optional[str] = None
    cost: Optional[float] = None
    status: Optional[str] = None
    notes: Optional[str] = None

class MaintenanceResponse(MaintenanceBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True
