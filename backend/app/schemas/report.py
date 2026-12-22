from datetime import datetime
from typing import Optional
from pydantic import BaseModel

class ReportBase(BaseModel):
    title: str
    report_type: str  # Fleet, Driver, Fuel, Maintenance, Shipment, Vehicle, Trip
    file_format: str  # PDF, Excel, CSV
    file_url: Optional[str] = None

class ReportCreate(ReportBase):
    pass

class ReportResponse(ReportBase):
    id: int
    generated_by_id: Optional[int] = None
    created_at: datetime

    class Config:
        from_attributes = True
