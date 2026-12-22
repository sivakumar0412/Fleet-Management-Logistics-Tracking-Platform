from datetime import datetime
from typing import Optional
from pydantic import BaseModel

class VehicleBase(BaseModel):
    registration_number: str
    vehicle_type: str
    make: str
    model: str
    capacity_kg: float
    fuel_type: str
    status: Optional[str] = "Available"
    insurance_details: Optional[str] = None
    rc_details: Optional[str] = None
    purchase_date: Optional[str] = None
    current_driver_id: Optional[int] = None

class VehicleCreate(VehicleBase):
    pass

class VehicleUpdate(BaseModel):
    registration_number: Optional[str] = None
    vehicle_type: Optional[str] = None
    make: Optional[str] = None
    model: Optional[str] = None
    capacity_kg: Optional[float] = None
    fuel_type: Optional[str] = None
    status: Optional[str] = None
    insurance_details: Optional[str] = None
    rc_details: Optional[str] = None
    purchase_date: Optional[str] = None
    current_driver_id: Optional[int] = None

class VehicleResponse(VehicleBase):
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
