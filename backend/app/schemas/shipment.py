from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel

class ShipmentBase(BaseModel):
    sender_name: str
    sender_address: str
    receiver_name: str
    receiver_address: str
    origin: str
    destination: str
    weight_kg: float
    volume_m3: Optional[float] = 0.0
    status: Optional[str] = "Created"
    eta: Optional[str] = None
    assigned_vehicle_id: Optional[int] = None
    assigned_driver_id: Optional[int] = None

class ShipmentCreate(ShipmentBase):
    pass

class ShipmentUpdate(BaseModel):
    sender_name: Optional[str] = None
    sender_address: Optional[str] = None
    receiver_name: Optional[str] = None
    receiver_address: Optional[str] = None
    origin: Optional[str] = None
    destination: Optional[str] = None
    weight_kg: Optional[float] = None
    volume_m3: Optional[float] = None
    status: Optional[str] = None
    eta: Optional[str] = None
    assigned_vehicle_id: Optional[int] = None
    assigned_driver_id: Optional[int] = None

class ShipmentResponse(ShipmentBase):
    id: int
    tracking_number: str
    timeline_json: Optional[str] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
