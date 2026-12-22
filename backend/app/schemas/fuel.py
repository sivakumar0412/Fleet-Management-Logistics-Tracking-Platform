from datetime import datetime
from typing import Optional
from pydantic import BaseModel

class FuelLogBase(BaseModel):
    vehicle_id: int
    driver_id: int
    fuel_amount_liters: float
    cost: float
    odometer_km: float
    fuel_date: str
    receipt_ref: Optional[str] = None

class FuelLogCreate(FuelLogBase):
    pass

class FuelLogResponse(FuelLogBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True
