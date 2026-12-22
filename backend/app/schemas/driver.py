from datetime import datetime
from typing import Optional
from pydantic import BaseModel
from app.schemas.user import UserResponse

class DriverBase(BaseModel):
    license_number: str
    license_expiry: str
    status: Optional[str] = "Available"

class DriverCreate(DriverBase):
    user_id: int

class DriverUpdate(BaseModel):
    license_number: Optional[str] = None
    license_expiry: Optional[str] = None
    status: Optional[str] = None
    rating: Optional[float] = None

class DriverResponse(DriverBase):
    id: int
    user_id: int
    rating: float
    total_trips: int
    created_at: datetime
    user: Optional[UserResponse] = None

    class Config:
        from_attributes = True

class AttendanceCreate(BaseModel):
    driver_id: int
    date: str
    check_in: Optional[str] = None
    check_out: Optional[str] = None
    status: Optional[str] = "Present"

class AttendanceResponse(AttendanceCreate):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True
