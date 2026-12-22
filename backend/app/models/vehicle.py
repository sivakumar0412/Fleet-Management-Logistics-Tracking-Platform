from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.database.session import Base

class Vehicle(Base):
    __tablename__ = "vehicles"

    id = Column(Integer, primary_key=True, index=True)
    registration_number = Column(String, unique=True, index=True, nullable=False)
    vehicle_type = Column(String, nullable=False)  # Truck, Van, Cargo Container, Pickup
    make = Column(String, nullable=False)
    model = Column(String, nullable=False)
    capacity_kg = Column(Float, nullable=False)
    fuel_type = Column(String, nullable=False)  # Diesel, Electric, Petrol, Hybrid
    current_driver_id = Column(Integer, ForeignKey("drivers.id"), nullable=True)
    status = Column(String, default="Available", index=True)  # Available, In Transit, Maintenance, Out of Service
    insurance_details = Column(String, nullable=True)
    rc_details = Column(String, nullable=True)
    purchase_date = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    current_driver = relationship("Driver", foreign_keys=[current_driver_id], back_populates="assigned_vehicle")
    trips = relationship("Trip", back_populates="vehicle")
    shipments = relationship("Shipment", back_populates="vehicle")
    maintenance_records = relationship("Maintenance", back_populates="vehicle")
    fuel_logs = relationship("FuelLog", back_populates="vehicle")
    gps_locations = relationship("GPSLocation", back_populates="vehicle")
