from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from app.database.session import Base

class Maintenance(Base):
    __tablename__ = "maintenance"

    id = Column(Integer, primary_key=True, index=True)
    vehicle_id = Column(Integer, ForeignKey("vehicles.id"), nullable=False)
    service_type = Column(String, nullable=False)  # Oil Change, Brake Service, Tyre Replacement, Engine Service, General Inspection
    scheduled_date = Column(String, nullable=False)
    completed_date = Column(String, nullable=True)
    cost = Column(Float, default=0.0)
    status = Column(String, default="Pending", index=True)  # Pending, Scheduled, In Progress, Completed
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    vehicle = relationship("Vehicle", back_populates="maintenance_records")
