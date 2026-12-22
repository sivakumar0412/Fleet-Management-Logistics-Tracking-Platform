from typing import List, Optional
from sqlalchemy.orm import Session
from app.repositories.base import CRUDBase
from app.models.vehicle import Vehicle
from app.models.driver import Driver
from app.models.maintenance import Maintenance
from app.models.fuel import FuelLog

class VehicleRepository(CRUDBase[Vehicle]):
    def get_by_registration(self, db: Session, reg_number: str) -> Optional[Vehicle]:
        return db.query(Vehicle).filter(Vehicle.registration_number == reg_number).first()

    def filter_vehicles(self, db: Session, status: Optional[str] = None, vehicle_type: Optional[str] = None, search: Optional[str] = None) -> List[Vehicle]:
        query = db.query(Vehicle)
        if status:
            query = query.filter(Vehicle.status == status)
        if vehicle_type:
            query = query.filter(Vehicle.vehicle_type == vehicle_type)
        if search:
            query = query.filter(
                (Vehicle.registration_number.ilike(f"%{search}%")) |
                (Vehicle.make.ilike(f"%{search}%")) |
                (Vehicle.model.ilike(f"%{search}%"))
            )
        return query.all()

class DriverRepository(CRUDBase[Driver]):
    def get_by_user_id(self, db: Session, user_id: int) -> Optional[Driver]:
        return db.query(Driver).filter(Driver.user_id == user_id).first()

    def get_by_license(self, db: Session, license_num: str) -> Optional[Driver]:
        return db.query(Driver).filter(Driver.license_number == license_num).first()

vehicle_repo = VehicleRepository(Vehicle)
driver_repo = DriverRepository(Driver)
maintenance_repo = CRUDBase(Maintenance)
fuel_repo = CRUDBase(FuelLog)
