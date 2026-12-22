from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from app.database.session import Base

class Report(Base):
    __tablename__ = "reports"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    report_type = Column(String, nullable=False)  # Fleet, Driver, Fuel, Maintenance, Shipment, Vehicle, Trip
    file_format = Column(String, nullable=False)  # PDF, Excel, CSV
    file_url = Column(String, nullable=True)
    generated_by_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
