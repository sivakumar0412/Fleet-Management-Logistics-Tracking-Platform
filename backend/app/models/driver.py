from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.database.session import Base

class Driver(Base):
    __tablename__ = "drivers"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True, nullable=False)
    license_number = Column(String, unique=True, index=True, nullable=False)
    license_expiry = Column(String, nullable=False)
    status = Column(String, default="Available", index=True)  # Available, On Duty, Off Duty, Suspended
    rating = Column(Float, default=5.0)
    total_trips = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="driver_profile")
    assigned_vehicle = relationship("Vehicle", foreign_keys="Vehicle.current_driver_id", back_populates="current_driver")
    trips = relationship("Trip", back_populates="driver")
    shipments = relationship("Shipment", back_populates="driver")
    fuel_logs = relationship("FuelLog", back_populates="driver")
    attendances = relationship("Attendance", back_populates="driver")
